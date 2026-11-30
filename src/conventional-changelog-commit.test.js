const commitPartial = require("../release-it/conventional-changelog-commit");

// Commit objects are shaped like the output of conventional-commits-parser
// with the conventionalcommits preset, which puts the first trailer-like line
// and everything after it into `footer`.
function render(commit, context = {}) {
    return commitPartial(
        { linkReferences: false, ...context },
        { hash: "abc123", shortHash: "abc", subject: "Subject.", ...commit },
    );
}

describe("conventional-changelog-commit", () => {
    it("renders scope, subject and hash.", () => {
        expect(render({ scope: "pat-x" })).toBe("**pat-x:** Subject. abc123");
    });

    it("renders body and footer as separate paragraphs.", () => {
        expect(render({ body: "Body.", footer: "Ref: ADR 0003" })).toBe(
            "Subject. abc123\n\nBody.\n\nRef: ADR 0003",
        );
    });

    describe("attribution trailers", () => {
        it("removes an Assisted-by footer.", () => {
            expect(render({ body: "Body.", footer: "Assisted-by: GPT-6" })).toBe(
                "Subject. abc123\n\nBody.",
            );
        });

        it.each([
            "Assisted-by",
            "Assisted-By",
            "ASSISTED-BY",
            "Assisted by",
            "assisted by",
        ])("removes an '%s' line.", (key) => {
            // The parser does not recognize "Assisted by:" as a footer
            // token, so it ends up in the body.
            expect(render({ body: `Body.\n\n${key}: X`, footer: null })).toBe(
                "Subject. abc123\n\nBody.",
            );
            expect(render({ body: "Body.", footer: `${key}: X` })).toBe(
                "Subject. abc123\n\nBody.",
            );
        });

        it.each([
            "Co-authored-by",
            "Co-Authored-By",
            "co-authored-by",
            "CO-AUTHORED-BY",
        ])("removes a '%s' line.", (key) => {
            expect(
                render({
                    body: "Body.",
                    footer: `${key}: Someone <someone@example.com>`,
                }),
            ).toBe("Subject. abc123\n\nBody.");
        });

        it("keeps lines which only mention attribution words.", () => {
            expect(
                render({ body: "Assisted by the new API.\nCo-authored-by convention." }),
            ).toBe(
                "Subject. abc123\n\nAssisted by the new API.\nCo-authored-by convention.",
            );
        });

        it("leaves no empty paragraph if only trailers are present.", () => {
            expect(render({ body: "", footer: "Assisted-by: GPT-6" })).toBe(
                "Subject. abc123",
            );
        });

        it("keeps other footer lines.", () => {
            expect(
                render({
                    body: "Body.",
                    footer: [
                        "Ref: ADR 0003",
                        "Signed-off-by: A <a@example.com>",
                        "Assisted-by: X",
                        "Co-authored-by: Y <y@example.com>",
                    ].join("\n"),
                }),
            ).toBe(
                "Subject. abc123\n\nBody.\n\nRef: ADR 0003\nSigned-off-by: A <a@example.com>",
            );
        });

        it("keeps a BREAKING CHANGE footer.", () => {
            expect(
                render({
                    body: "Body.",
                    footer: "BREAKING CHANGE: API removed.\n\nAssisted-by: X",
                }),
            ).toBe("Subject. abc123\n\nBody.\n\nBREAKING CHANGE: API removed.");
        });

        it("keeps paragraphs following a trailer.", () => {
            expect(render({ body: "First.", footer: "Assisted-by: X\n\nSecond." })).toBe(
                "Subject. abc123\n\nFirst.\n\nSecond.",
            );
        });

        it("handles CRLF line endings.", () => {
            expect(
                render({ body: "Body.", footer: "Assisted-by: X\r\nRef: ADR 0003\r\n" }),
            ).toBe("Subject. abc123\n\nBody.\n\nRef: ADR 0003");
        });

        it("removes trailers from the body.", () => {
            expect(render({ body: "Body.\nAssisted-by: X", footer: null })).toBe(
                "Subject. abc123\n\nBody.",
            );
        });
    });

    it("appends issue references.", () => {
        expect(
            render({
                body: "Body.",
                footer: "Assisted-by: X",
                references: [{ issue: "12" }],
            }),
        ).toBe("Subject. abc123\n\nBody.\n\ncloses #12");
    });
});
