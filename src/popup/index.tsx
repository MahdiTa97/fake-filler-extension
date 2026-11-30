import React from "react";
import { render } from "react-dom";

import { loadUiPreferences } from "src/common/preferences";
import Popup from "src/popup/Popup";

import "src/popup/popup.scss";

loadUiPreferences().then(() => {
  render(<Popup />, document.getElementById("root"));
});
