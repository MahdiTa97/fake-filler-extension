import React from "react";
import { render } from "react-dom";
import { HashRouter, Route } from "react-router-dom";

import { loadUiPreferences } from "src/common/preferences";
import App from "src/options/components/App";

loadUiPreferences().then(() => {
  render(
    <HashRouter>
      <Route path="/" component={App} />
    </HashRouter>,
    document.getElementById("root")
  );
});
