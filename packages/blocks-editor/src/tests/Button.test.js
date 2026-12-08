import * as React from "react";
import { IntlProvider } from "react-intl";
import { fireEvent, render, screen } from "@testing-library/react";

import blockButton from "../blocks/Button";

const ButtonBlock = blockButton.component;

const renderButton = (data) => {
  const onUpdate = jest.fn();
  render(
    <IntlProvider locale="en" messages={{}} onError={() => {}}>
      <ButtonBlock data={data} onUpdate={onUpdate} />
    </IntlProvider>
  );
  return onUpdate;
};

const data = { label: "Buy", url: "/shop", type: "primary", target: "_self" };

test("saves an empty url when the url field is cleared", () => {
  const onUpdate = renderButton(data);
  const input = screen.getByPlaceholderText("BlockButton__URL_PLACEHOLDER");

  fireEvent.change(input, { target: { value: "" } });
  fireEvent.blur(input);

  expect(onUpdate).toHaveBeenCalledWith({ ...data, url: "" });
});

test("saves an empty label when the label field is cleared", () => {
  const onUpdate = renderButton(data);
  const input = screen.getByPlaceholderText("BlockButton__TEXT_PLACEHOLDER");

  fireEvent.change(input, { target: { value: "" } });
  fireEvent.blur(input);

  expect(onUpdate).toHaveBeenCalledWith({ ...data, label: "" });
});

test("saves a new url on blur", () => {
  const onUpdate = renderButton(data);
  const input = screen.getByPlaceholderText("BlockButton__URL_PLACEHOLDER");

  fireEvent.change(input, { target: { value: "/new" } });
  fireEvent.blur(input);

  expect(onUpdate).toHaveBeenCalledWith({ ...data, url: "/new" });
});

test("saves a new label on blur", () => {
  const onUpdate = renderButton(data);
  const input = screen.getByPlaceholderText("BlockButton__TEXT_PLACEHOLDER");

  fireEvent.change(input, { target: { value: "Sell" } });
  fireEvent.blur(input);

  expect(onUpdate).toHaveBeenCalledWith({ ...data, label: "Sell" });
});
