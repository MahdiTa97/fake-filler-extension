import React, { useState } from "react";
import { DragDropContext, Draggable, Droppable, DropResult } from "react-beautiful-dnd";
import { Link, Redirect, useHistory, useParams } from "react-router-dom";

import { t, formatNumber, useLocale } from "src/common/ui-i18n";
import { recordCustomFieldCreated, recordProfileCreated, recordValidUrlPattern } from "src/common/stats";
import { ICustomField, IFakeFillerOptions, IProfile } from "src/types";
import { useOptions } from "src/options/data";
import { isPersianType } from "src/options/field-model";
import FieldFormModal from "src/options/components/profiles/FieldFormModal";
import ProfileModal from "src/options/components/profiles/ProfileModal";
import Button, { IconButton } from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import { Badge, Card, EmptyState, PageHeader, Skeleton } from "src/options/components/ui/Layout";
import { ConfirmDialog } from "src/options/components/ui/Modal";
import { useToast } from "src/options/components/ui/Toast";

function reorder(list: ICustomField[], from: number, to: number): ICustomField[] {
  const next = list.slice();
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export default function ProfilesPage() {
  useLocale();
  const { id } = useParams<{ id?: string }>();
  const history = useHistory();
  const toast = useToast();
  const { options, save } = useOptions();

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<IProfile | null>(null);
  const [fieldModalOpen, setFieldModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<ICustomField | null>(null);
  const [editingIndex, setEditingIndex] = useState(-1);
  const [deleteProfileOpen, setDeleteProfileOpen] = useState(false);
  const [deleteFieldIndex, setDeleteFieldIndex] = useState<number | null>(null);

  if (!options) {
    return (
      <>
        <PageHeader title={t("profiles.title")} subtitle={t("profiles.subtitle")} />
        <div className="ff-profiles">
          <Skeleton height={220} />
          <Skeleton height={320} />
        </div>
      </>
    );
  }

  const isDefault = !id || id === "default";
  const profileIndex = isDefault ? -1 : parseInt(id || "", 10);

  if (!isDefault && (Number.isNaN(profileIndex) || profileIndex < 0 || profileIndex >= options.profiles.length)) {
    return <Redirect to="/profiles" />;
  }

  const currentProfile = profileIndex >= 0 ? options.profiles[profileIndex] : null;
  const fields = currentProfile ? currentProfile.fields : options.fields;

  function commitFields(nextFields: ICustomField[]) {
    if (!options) return;
    const next: IFakeFillerOptions = { ...options };

    if (profileIndex < 0) {
      next.fields = nextFields;
    } else {
      next.profiles = options.profiles.slice();
      next.profiles[profileIndex] = { ...next.profiles[profileIndex], fields: nextFields };
    }

    save(next);
  }

  function handleProfileSave(profile: IProfile, isNew: boolean) {
    if (!options) return;
    const next: IFakeFillerOptions = { ...options, profiles: options.profiles.slice() };

    if (isNew) {
      next.profiles.push(profile);
      save(next);
      recordProfileCreated(profile.name);
      recordValidUrlPattern();
      toast.showToast(t("common.saved"));
      setProfileModalOpen(false);
      history.push(`/profiles/${next.profiles.length - 1}`);
      return;
    }

    next.profiles[profileIndex] = profile;
    save(next);
    recordValidUrlPattern();
    toast.showToast(t("common.saved"));
    setProfileModalOpen(false);
  }

  function handleFieldSave(field: ICustomField, isNew: boolean) {
    if (!options) return;

    if (isNew) {
      const nextFields = fields.slice();
      nextFields.splice(editingIndex < 0 ? fields.length : editingIndex, 0, field);
      commitFields(nextFields);
      recordCustomFieldCreated(field.name, field.type);
    } else {
      const nextFields = fields.slice();
      nextFields[editingIndex] = field;
      commitFields(nextFields);
    }

    toast.showToast(t("common.saved"));
    setFieldModalOpen(false);
    setEditingField(null);
    setEditingIndex(-1);
  }

  function handleDeleteProfile() {
    if (!options || profileIndex < 0) return;
    const next = { ...options, profiles: options.profiles.slice() };
    next.profiles.splice(profileIndex, 1);
    save(next);
    toast.showToast(t("common.saved"));
    setDeleteProfileOpen(false);
    history.push("/profiles");
  }

  function handleDeleteField() {
    if (deleteFieldIndex === null) return;
    const nextFields = fields.slice();
    nextFields.splice(deleteFieldIndex, 1);
    commitFields(nextFields);
    toast.showToast(t("common.saved"));
    setDeleteFieldIndex(null);
  }

  function onDragEnd(result: DropResult) {
    if (!result.destination || result.source.index === result.destination.index) {
      return;
    }

    commitFields(reorder(fields, result.source.index, result.destination.index));
  }

  function openNewField(index: number) {
    setEditingField(null);
    setEditingIndex(index);
    setFieldModalOpen(true);
  }

  return (
    <>
      <PageHeader
        title={t("profiles.title")}
        subtitle={t("profiles.subtitle")}
        actions={
          <Button
            variant="primary"
            icon="plus"
            onClick={() => {
              setEditingProfile(null);
              setProfileModalOpen(true);
            }}
          >
            {t("profiles.newProfile")}
          </Button>
        }
      />

      <div className="ff-profiles">
        <aside className="ff-profile-list" aria-label={t("profiles.title")}>
          <Link to="/profiles" className={isDefault ? "ff-profile-item is-active" : "ff-profile-item"}>
            <span className="ff-profile-item__name">{t("profiles.defaultName")}</span>
            <span className="ff-profile-item__meta">{formatNumber(options.fields.length)}</span>
          </Link>
          {options.profiles.map((profile, index) => (
            <Link
              key={`${profile.name}-${index}`}
              to={`/profiles/${index}`}
              className={profileIndex === index ? "ff-profile-item is-active" : "ff-profile-item"}
            >
              <span className="ff-profile-item__name">{profile.name}</span>
              <span className="ff-profile-item__meta">{formatNumber(profile.fields.length)}</span>
            </Link>
          ))}
          {options.profiles.length === 0 && <p className="ff-profile-list__hint">{t("profiles.emptyBody")}</p>}
        </aside>

        <div className="ff-profile-detail">
          {currentProfile ? (
            <div className="ff-profile-detail__header">
              <div className="ff-profile-detail__text">
                <h2 className="ff-profile-detail__name">{currentProfile.name}</h2>
                <p className="ff-profile-detail__pattern">
                  <span>{t("profiles.urlPattern")}</span>
                  <code className="u-mono force-ltr" dir="ltr">
                    {currentProfile.urlMatch}
                  </code>
                </p>
              </div>
              <div className="ff-inline">
                <Button size="sm" icon="plus" onClick={() => openNewField(fields.length)}>
                  {t("profiles.addField")}
                </Button>
                <Button
                  size="sm"
                  icon="edit"
                  onClick={() => {
                    setEditingProfile(currentProfile);
                    setProfileModalOpen(true);
                  }}
                >
                  {t("common.edit")}
                </Button>
                <IconButton
                  icon="trash"
                  label={t("profiles.deleteProfile")}
                  size="sm"
                  onClick={() => setDeleteProfileOpen(true)}
                />
              </div>
            </div>
          ) : (
            <div className="ff-profile-detail__header">
              <div className="ff-profile-detail__text">
                <h2 className="ff-profile-detail__name">{t("profiles.defaultName")}</h2>
                <p className="ff-profile-detail__pattern">{t("profiles.defaultHint")}</p>
              </div>
            </div>
          )}

          {fields.length === 0 ? (
            <Card>
              <EmptyState
                icon="layers"
                title={currentProfile ? t("profiles.fieldsEmptyTitle") : t("profiles.emptyTitle")}
                body={currentProfile ? t("profiles.fieldsEmptyBody") : t("profiles.emptyBody")}
                action={
                  currentProfile ? (
                    <Button variant="primary" icon="plus" onClick={() => openNewField(0)}>
                      {t("profiles.fieldsEmptyCta")}
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      icon="plus"
                      onClick={() => {
                        setEditingProfile(null);
                        setProfileModalOpen(true);
                      }}
                    >
                      {t("profiles.emptyCta")}
                    </Button>
                  )
                }
              />
            </Card>
          ) : (
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId="fields">
                {(provided) => (
                  <div className="ff-fields" ref={provided.innerRef} {...provided.droppableProps}>
                    <div className="ff-field-add-row">
                      <button type="button" className="ff-field-add" onClick={() => openNewField(0)}>
                        <Icon name="plus" size={14} />
                        {t("profiles.addFieldHere")}
                      </button>
                    </div>
                    {fields.map((field, index) => (
                      <React.Fragment key={`${field.name}-${index}`}>
                        <Draggable draggableId={`field-${index}`} index={index}>
                          {(dragProvided, snapshot) => (
                            <div
                              className={snapshot.isDragging ? "ff-field-row is-dragging" : "ff-field-row"}
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                            >
                              <span
                                className="ff-field-row__grip"
                                {...dragProvided.dragHandleProps}
                                aria-label={t("common.dragToReorder")}
                              >
                                <Icon name="grip" size={16} />
                              </span>
                              <div className="ff-field-row__body">
                                <div className="ff-field-row__title-row">
                                  <span className="ff-field-row__name">{field.name}</span>
                                  <Badge tone={isPersianType(field.type) ? "accent" : "neutral"}>
                                    {t(`fieldTypes.${field.type}` as "fieldTypes.text")}
                                  </Badge>
                                </div>
                                <div className="ff-field-row__matches">
                                  {field.match.slice(0, 4).map((match) => (
                                    <span className="ff-chip" key={match}>
                                      <span className="ff-chip__text">{match}</span>
                                    </span>
                                  ))}
                                  {field.match.length > 4 && (
                                    <span className="ff-field-row__more" dir="ltr">
                                      +{formatNumber(field.match.length - 4)}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="ff-field-row__actions">
                                <IconButton
                                  icon="edit"
                                  label={t("common.edit")}
                                  size="sm"
                                  onClick={() => {
                                    setEditingField(field);
                                    setEditingIndex(index);
                                    setFieldModalOpen(true);
                                  }}
                                />
                                <IconButton
                                  icon="trash"
                                  label={t("common.delete")}
                                  size="sm"
                                  onClick={() => setDeleteFieldIndex(index)}
                                />
                              </div>
                            </div>
                          )}
                        </Draggable>
                        <div className="ff-field-add-row">
                          <button type="button" className="ff-field-add" onClick={() => openNewField(index + 1)}>
                            <Icon name="plus" size={14} />
                            {t("profiles.addFieldHere")}
                          </button>
                        </div>
                      </React.Fragment>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          )}
        </div>
      </div>

      <ProfileModal
        open={profileModalOpen}
        profile={editingProfile}
        onClose={() => setProfileModalOpen(false)}
        onSave={handleProfileSave}
      />

      <FieldFormModal
        open={fieldModalOpen}
        field={editingField}
        onClose={() => {
          setFieldModalOpen(false);
          setEditingField(null);
        }}
        onSave={handleFieldSave}
      />

      <ConfirmDialog
        open={deleteProfileOpen}
        title={t("profiles.deleteTitle", { name: currentProfile ? currentProfile.name : "" })}
        body={t("profiles.deleteBody", { count: fields.length })}
        confirmLabel={t("common.delete")}
        onConfirm={handleDeleteProfile}
        onClose={() => setDeleteProfileOpen(false)}
      />

      <ConfirmDialog
        open={deleteFieldIndex !== null}
        title={t("fieldForm.deleteTitle")}
        body={t("fieldForm.deleteBody", { name: deleteFieldIndex !== null ? fields[deleteFieldIndex].name : "" })}
        confirmLabel={t("common.delete")}
        onConfirm={handleDeleteField}
        onClose={() => setDeleteFieldIndex(null)}
      />
    </>
  );
}
