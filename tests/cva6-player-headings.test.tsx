import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PublishedClassroomPlayer } from "@/components/PublishedClassroomPlayer";
import { getPublishedClassroom } from "@/data/published-classrooms";

describe("CVA6 guide heading hierarchy", () => {
  for (const locale of ["en", "zh"] as const) {
    it(`uses the page heading only in the standalone ${locale} player`, () => {
      const classroom = getPublishedClassroom(`cva6-project-intro-${locale}`)!;
      for (const standalone of [true, false]) {
        const html = renderToStaticMarkup(
          <PublishedClassroomPlayer classroom={classroom} locale={locale} standalone={standalone} />,
        );
        expect(html.match(/<h1\b/g) ?? []).toHaveLength(standalone ? 1 : 0);
        expect(html).toContain(`>${classroom.stage.name}</${standalone ? "h1" : "h2"}>`);
        expect(html).not.toContain("<main");
      }
    });
  }
});
