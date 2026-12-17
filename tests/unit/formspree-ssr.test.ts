import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { FormspreeContactForm } from "~/features/contact/components/FormspreeContactForm";

afterEach(() => vi.unstubAllGlobals());
it("renders a configured SDK form during prerender without DOM or network", () => {
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  const html = renderToString(
    createElement(FormspreeContactForm, { formId: "qatest" }),
  );
  expect(html).toContain("Formulir kontak");
  expect(html).toContain('method="post"');
  expect(fetchMock).not.toHaveBeenCalled();
});
