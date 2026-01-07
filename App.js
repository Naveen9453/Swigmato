import React from "react";
import ReactDOM from "react-dom";
import { createRoot } from "react-dom/client";
const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "heading", key: "h1-1" }, "I am h1 tag"),
    React.createElement(
      "h1",
      { id: "heading", key: "h1-2" },
      "I am second h1 tag"
    ),
  ])
);

const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello world from React!"
);
const root = createRoot(document.getElementById("root"));

root.render(parent);
