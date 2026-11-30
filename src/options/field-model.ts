import moment from "moment";
import RandExp from "randexp";

import DataGenerator from "src/common/data-generator";
import { domains } from "src/common/dummy-data";
import { ICustomField, CustomFieldTypes } from "src/types";

export interface FieldDraft {
  type: CustomFieldTypes;
  name: string;
  match: string[];
  min: string;
  max: string;
  decimalPlaces: string;
  maxLength: string;
  template: string;
  list: string[];
  minDate: string;
  maxDate: string;
  emailPrefix: string;
  emailHostname: "list" | "random";
  emailHostnameList: string[];
  emailUsername: "list" | "name" | "random" | "username" | "regex";
  emailUsernameList: string[];
  emailUsernameRegEx: string;
}

export const DATA_TYPE_GROUPS: { id: string; types: CustomFieldTypes[] }[] = [
  {
    id: "persian",
    types: [
      "iran-national-id",
      "persian-date",
      "persian-postal-code",
      "persian-city",
      "persian-province",
      "persian-address",
    ],
  },
  {
    id: "human",
    types: ["first-name", "last-name", "full-name", "email", "telephone", "username", "organization", "text"],
  },
  {
    id: "other",
    types: ["number", "date", "url", "alphanumeric", "regex", "randomized-list"],
  },
];

const persianTypes: CustomFieldTypes[] = [
  "iran-national-id",
  "persian-date",
  "persian-postal-code",
  "persian-city",
  "persian-province",
  "persian-address",
];

export function isPersianType(type: CustomFieldTypes): boolean {
  return persianTypes.indexOf(type) !== -1;
}

export function emptyDraft(type: CustomFieldTypes): FieldDraft {
  return {
    type,
    name: "",
    match: [],
    min: "",
    max: "",
    decimalPlaces: "0",
    maxLength: "",
    template: defaultTemplate(type),
    list: [],
    minDate: "",
    maxDate: "",
    emailPrefix: "",
    emailHostname: "list",
    emailHostnameList: ["mailinator.com"],
    emailUsername: "random",
    emailUsernameList: [],
    emailUsernameRegEx: "",
  };
}

function defaultTemplate(type: CustomFieldTypes): string {
  if (type === "telephone") {
    return "09XXXXXXXXX";
  }
  if (type === "date") {
    return "DD-MMM-YYYY";
  }
  return "";
}

export function draftFromField(field: ICustomField): FieldDraft {
  return {
    type: field.type,
    name: field.name,
    match: field.match.slice(),
    min: typeof field.min === "number" ? String(field.min) : "",
    max: typeof field.max === "number" ? String(field.max) : "",
    decimalPlaces: typeof field.decimalPlaces === "number" ? String(field.decimalPlaces) : "0",
    maxLength: typeof field.maxLength === "number" ? String(field.maxLength) : "",
    template: field.template || defaultTemplate(field.type),
    list: field.list ? field.list.slice() : [],
    minDate: field.minDate || "",
    maxDate: field.maxDate || "",
    emailPrefix: field.emailPrefix || "",
    emailHostname: field.emailHostname === "random" ? "random" : "list",
    emailHostnameList: field.emailHostnameList ? field.emailHostnameList.slice() : ["mailinator.com"],
    emailUsername: field.emailUsername || "random",
    emailUsernameList: field.emailUsernameList ? field.emailUsernameList.slice() : [],
    emailUsernameRegEx: field.emailUsernameRegEx || "",
  };
}

export function fieldFromDraft(draft: FieldDraft): ICustomField {
  const field: ICustomField = {
    type: draft.type,
    name: draft.name.trim(),
    match: draft.match,
  };

  const min = parseInt(draft.min, 10);
  const max = parseInt(draft.max, 10);

  switch (draft.type) {
    case "number":
      field.min = Number.isNaN(min) ? 1 : min;
      field.max = Number.isNaN(max) ? 100 : max;
      field.decimalPlaces = parseInt(draft.decimalPlaces, 10) || 0;
      break;

    case "text":
      field.min = Number.isNaN(min) ? 10 : min;
      field.max = Number.isNaN(max) ? 30 : max;
      field.maxLength = parseInt(draft.maxLength, 10) || undefined;
      break;

    case "telephone":
      field.template = draft.template.trim() || "09XXXXXXXXX";
      break;

    case "date":
      field.template = draft.template.trim() || "DD-MMM-YYYY";
      if (!Number.isNaN(min)) field.min = min;
      if (!Number.isNaN(max)) field.max = max;
      if (draft.minDate) field.minDate = draft.minDate;
      if (draft.maxDate) field.maxDate = draft.maxDate;
      break;

    case "alphanumeric":
    case "regex":
      field.template = draft.template.trim();
      break;

    case "randomized-list":
      field.list = draft.list;
      break;

    case "email":
      field.emailPrefix = draft.emailPrefix.trim();
      field.emailHostname = draft.emailHostname;
      field.emailHostnameList = draft.emailHostnameList;
      field.emailUsername = draft.emailUsername;
      field.emailUsernameList = draft.emailUsernameList;
      field.emailUsernameRegEx = draft.emailUsernameRegEx.trim();
      break;

    default:
      break;
  }

  return field;
}

const generator = new DataGenerator();

export function sampleForField(field: ICustomField): string {
  try {
    switch (field.type) {
      case "first-name":
        return generator.firstName();
      case "last-name":
        return generator.lastName();
      case "full-name":
        return `${generator.firstName()} ${generator.lastName()}`;
      case "organization":
        return generator.organizationName();
      case "username":
        return generator.scrambledWord(5, 10).toLowerCase();
      case "telephone":
        return generator.phoneNumber(field.template);
      case "number":
        return String(
          generator.randomNumber(field.min === 0 ? 0 : field.min || 1, field.max || 100, field.decimalPlaces || 0)
        );
      case "date": {
        const minDate = field.minDate ? moment(field.minDate).toDate() : undefined;
        const maxDate = field.maxDate ? moment(field.maxDate).toDate() : undefined;
        return moment(generator.date(minDate, maxDate)).format(field.template || "DD-MMM-YYYY");
      }
      case "url":
        return generator.website();
      case "text":
        return generator.paragraph(field.min || 10, field.max || 30, field.maxLength || 30);
      case "alphanumeric":
        return generator.alphanumeric(field.template || "");
      case "regex":
        return new RandExp(field.template || "").gen();
      case "randomized-list":
        return field.list && field.list.length > 0 ? field.list[generator.randomNumber(0, field.list.length - 1)] : "";
      case "iran-national-id":
        return generator.iranNationalId();
      case "persian-date":
        return generator.persianDate();
      case "persian-address":
        return generator.persianAddress();
      case "persian-city":
        return generator.persianCity();
      case "persian-province":
        return generator.persianProvince();
      case "persian-postal-code":
        return generator.persianPostalCode();
      case "email": {
        let username = "";
        if (field.emailUsername === "list" && field.emailUsernameList && field.emailUsernameList.length > 0) {
          username = field.emailUsernameList[generator.randomNumber(0, field.emailUsernameList.length - 1)];
        } else if (field.emailUsername === "regex" && field.emailUsernameRegEx) {
          username = new RandExp(field.emailUsernameRegEx).gen();
        } else if (field.emailUsername === "name") {
          username = generator.firstName().toLowerCase();
        } else if (field.emailUsername === "username") {
          username = generator.scrambledWord(5, 10).toLowerCase();
        } else {
          username = generator.scrambledWord(5, 10).toLowerCase();
        }

        const hostname =
          field.emailHostname === "random"
            ? domains[generator.randomNumber(0, domains.length - 1)]
            : (field.emailHostnameList || ["mailinator.com"])[0];

        return `${field.emailPrefix || ""}${username}@${hostname}`;
      }
      default:
        return generator.phrase(20);
    }
  } catch (error) {
    return "";
  }
}

export function isValidPattern(value: string): boolean {
  try {
    // eslint-disable-next-line no-new
    new RegExp(value);
    return true;
  } catch (error) {
    return false;
  }
}
