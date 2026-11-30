import ElementFiller from "src/common/element-filler";
import { IFakeFillerOptions } from "src/types";

class FakeFiller {
  private elementFiller: ElementFiller;
  private clickedElement: HTMLElement | undefined;

  constructor(options: IFakeFillerOptions, profileIndex = -1) {
    this.elementFiller = new ElementFiller(options, profileIndex);
  }

  private fillAllElements(container: Document | HTMLElement): number {
    let filled = 0;

    container.querySelectorAll("input:not(:disabled):not([readonly])").forEach((element) => {
      if (this.elementFiller.fillInputElement(element as HTMLInputElement)) {
        filled += 1;
      }
    });

    container.querySelectorAll("textarea:not(:disabled):not([readonly])").forEach((element) => {
      if (this.elementFiller.fillTextAreaElement(element as HTMLTextAreaElement)) {
        filled += 1;
      }
    });

    container.querySelectorAll("select:not(:disabled):not([readonly])").forEach((element) => {
      if (this.elementFiller.fillSelectElement(element as HTMLSelectElement)) {
        filled += 1;
      }
    });

    container.querySelectorAll("[contenteditable]").forEach((element) => {
      if (this.elementFiller.fillContentEditableElement(element as HTMLElement)) {
        filled += 1;
      }
    });

    return filled;
  }

  public setClickedElement(element: HTMLElement | undefined): void {
    this.clickedElement = element;
  }

  public getTargetInfo(): { hasTarget: boolean; inForm: boolean } {
    const element = this.clickedElement || document.activeElement;

    if (!element || element === document.body || !(element instanceof HTMLElement)) {
      return { hasTarget: false, inForm: false };
    }

    return { hasTarget: true, inForm: Boolean(element.closest("form")) };
  }

  public fillAllInputs(): number {
    return this.fillAllElements(document);
  }

  public fillThisInput(): number {
    const element = this.clickedElement || document.activeElement;
    let filled = 0;

    if (element) {
      const tagName = element.tagName.toLowerCase();

      if (tagName === "input") {
        filled = this.elementFiller.fillInputElement(element as HTMLInputElement) ? 1 : 0;
      } else if (tagName === "textarea") {
        filled = this.elementFiller.fillTextAreaElement(element as HTMLTextAreaElement) ? 1 : 0;
      } else if (tagName === "select") {
        filled = this.elementFiller.fillSelectElement(element as HTMLSelectElement) ? 1 : 0;
      } else if ((element as HTMLElement).isContentEditable) {
        filled = this.elementFiller.fillContentEditableElement(element as HTMLElement) ? 1 : 0;
      }
    }

    this.setClickedElement(undefined);
    return filled;
  }

  public fillThisForm(): number {
    const element = this.clickedElement || document.activeElement;
    let filled = 0;

    if (element && element.tagName.toLowerCase() !== "body") {
      const form = element.closest("form");

      if (form) {
        filled = this.fillAllElements(form);
      }
    }

    this.setClickedElement(undefined);
    return filled;
  }
}

export default FakeFiller;
