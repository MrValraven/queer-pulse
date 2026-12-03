import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tseslint from "typescript-eslint";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import { defineConfig, globalIgnores } from "eslint/config";

// jsx-a11y's recommended set ships 31 of its 34 rules at "error". We take the
// rule list (and each rule's own options) but force every severity down to
// "warn": the existing tail of a11y debt is real and untriaged, so erroring
// would block every build today for problems nobody has had a chance to fix.
// Promote individual rules to "error" as each is driven to zero.
// The 3 rules recommended turns off (deprecated/superseded ones) stay off.
export const jsxA11yWarnings = Object.fromEntries(
  Object.entries(jsxA11y.flatConfigs.recommended.rules).map(([id, setting]) => {
    const severity = Array.isArray(setting) ? setting[0] : setting;
    if (severity === "off" || severity === 0) return [id, "off"];
    return [
      id,
      Array.isArray(setting) ? ["warn", ...setting.slice(1)] : "warn",
    ];
  }),
);

// Options for jsx-a11y/control-has-associated-label. This rule is NOT in the
// recommended set (so it's absent from jsxA11yWarnings above), and its schema
// default for `ignoreElements` is [] — configuring it as a bare "warn" would
// silently un-ignore input/textarea and re-introduce the ~550 htmlFor/id false
// positives described at its use site below. Exported so the fast a11y-only
// config (eslint.a11y.config.js, used by scripts/report-a11y.mjs) applies the
// IDENTICAL options and its ratchet count stays in lockstep with this gate.
export const controlHasAssociatedLabelOptions = {
  ignoreElements: [
    "audio",
    "canvas",
    "embed",
    "input",
    "textarea",
    "tr",
    "video",
  ],
  ignoreRoles: [
    "grid",
    "listbox",
    "menu",
    "menubar",
    "radiogroup",
    "row",
    "tablist",
    "toolbar",
    "tree",
    "treegrid",
  ],
  includeRoles: ["alert", "dialog"],
};

// Typography that is DELIBERATELY legal and must never be swept up by a range
// widening below. The house rule is "an icon is a react-icons component, never a
// Unicode glyph". It was never "no character above U+007F": a middot separator,
// real curly quotes, an ellipsis, a bullet, an en/em dash, a degree sign, a
// section mark and the numero sign are all genuine punctuation doing a
// punctuation job, and replacing any of them with an icon would make the copy
// worse. The guillemets « » are Portuguese quotation marks and appear in 19
// places in the PT catalogs; the command glyph ⌘ is a keycap label in a shortcut
// hint, which no icon set spells correctly. Every glyph rule below strips this
// set before it tests, so the allowlist survives a future widening.
const TYPOGRAPHIC_ALLOWLIST =
  /[\u{00AB}\u{00BB}\u{00B0}\u{00B7}\u{00A7}\u{2018}\u{2019}\u{201C}\u{201D}\u{2013}\u{2014}\u{2022}\u{2026}\u{2116}\u{2318}]/gu;

// Local rule: ban emoji glyphs in source — the platform uses react-icons instead
// of emoji (see CLAUDE.md). Country flags have no react-icons equivalent and are
// exempted per-file in the override block below.
//
// U+2039 / U+203A (‹ ›) were added on 2026-08-31: single guillemets are being
// used as chevron affordances, they read as an arrow rather than as quotation
// marks in an English/Portuguese UI, and the codebase had zero of them in a
// string literal, so the widening cost nothing.
const EMOJI =
  /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2039}\u{203A}\u{FE0F}]/u;

// Local rule: the OTHER glyph blocks that get pressed into service as icons.
// Split from `no-emoji` for one reason: five files still carry a hit that only
// their owner can fix (see the override block at the bottom of this config), and
// scoping `no-emoji` off for those files would also stop guarding them against
// actual emoji. Two separate rules means the exemption is surgical.
//
//   U+2300-23FF  Miscellaneous Technical: ⏱ ⏸ ⌫ ⎋. Icon shapes.
//   U+25A0-25FF  Geometric Shapes: ▸ ▾ ● ■ ▪ ◇. Chevrons and bullets-as-icons.
//   U+2460-24FF  Enclosed Alphanumerics: ⓘ ① ⓐ. Info and step markers.
//
// WHAT IS DELIBERATELY ABSENT, and why. Both were candidates on 2026-08-31 and
// both were measured before being rejected:
//
//   ×  U+00D7 appears 66 times in string literals and every single one is the
//      multiplication sign doing its actual job: "4×22 min", "2400 × 2400",
//      "min 2× rental", "moved {count}×", "6 households × €8,000". Banning it
//      would trade correct typography for an icon that means something else.
//   ←→ U+2190-21FF appears 104 times, and the overwhelming majority are prose
//      arrows meaning "to": "{from} → {to}", "Settings → Profile", "sl→pt",
//      "Arabic ↔ Portuguese interpreting", plus ← → ↑ ↓ used as arrow-KEY
//      labels in two keyboard-shortcut tables. A lexical rule cannot separate
//      those from "→" used as a next-affordance, and the affordance uses are a
//      handful against a hundred legitimate ones.
//
// Both are worth a human pass; neither is worth a rule that is wrong 95% of the
// time. Note also that no ESLint rule can see a CSS `content: "›"`. Five of
// those exist and are listed in docs/STYLE-RULES.md.
const GLYPH_ICON = /[\u{2300}-\u{23FF}\u{25A0}-\u{25FF}\u{2460}-\u{24FF}]/u;
const localPlugin = {
  rules: {
    "no-emoji": {
      meta: {
        type: "problem",
        docs: {
          description: "Disallow emoji glyphs; use a react-icons icon instead.",
        },
        messages: {
          emoji:
            "Avoid emoji glyphs — use a react-icons icon (react-icons/fi) instead.",
        },
      },
      create(context) {
        const report = (node, text) => {
          if (typeof text !== "string") return;
          if (EMOJI.test(text.replace(TYPOGRAPHIC_ALLOWLIST, ""))) {
            context.report({ node, messageId: "emoji" });
          }
        };
        return {
          Literal(node) {
            if (typeof node.value === "string") report(node, node.value);
          },
          JSXText(node) {
            report(node, node.value);
          },
          TemplateElement(node) {
            report(node, node.value?.raw);
          },
        };
      },
    },
    // Local rule: the glyph blocks in GLYPH_ICON above, banned for the same
    // reason as emoji: a Unicode character standing in for an icon does not
    // inherit the icon set's stroke weight, does not follow currentColor
    // predictably, and renders as a different shape on every platform. Same
    // node coverage as no-emoji (string literals, JSX text, template chunks),
    // same typography allowlist.
    "no-glyph-icon": {
      meta: {
        type: "problem",
        docs: {
          description:
            "Disallow technical, geometric and enclosed glyphs used as icons; use a react-icons icon instead.",
        },
        messages: {
          glyph:
            "Avoid using a Unicode glyph as an icon. Use a react-icons icon (react-icons/fi) instead.",
        },
      },
      create(context) {
        const report = (node, text) => {
          if (typeof text !== "string") return;
          if (GLYPH_ICON.test(text.replace(TYPOGRAPHIC_ALLOWLIST, ""))) {
            context.report({ node, messageId: "glyph" });
          }
        };
        return {
          Literal(node) {
            if (typeof node.value === "string") report(node, node.value);
          },
          JSXText(node) {
            report(node, node.value);
          },
          TemplateElement(node) {
            report(node, node.value?.raw);
          },
        };
      },
    },
    // Local rule: any anchor/Button/link that opens in a new tab
    // (`target="_blank"`) MUST carry `rel="noopener noreferrer"`. Without
    // `noopener`, the newly opened page can reach back through
    // `window.opener` and navigate the origin tab to a phishing page
    // (reverse tabnabbing). This app has no eslint-plugin-react, so
    // `react/jsx-no-target-blank` is unavailable without a new dependency —
    // this local rule fills that gap. It only fires when `target` is the
    // static string "_blank" (a dynamic `target={cond ? "_blank" : undefined}`
    // can't be resolved statically, so it is left alone) and when the `rel`
    // attribute is missing or is a static string that does not contain
    // "noopener". A dynamic `rel={...}` expression is left alone too, since
    // its contents can't be checked at lint time.
    "require-noopener-on-blank": {
      meta: {
        type: "problem",
        docs: {
          description:
            'Require rel="noopener noreferrer" on any element with target="_blank" (reverse-tabnabbing hardening).',
        },
        messages: {
          missing:
            'Add rel="noopener noreferrer" to target="_blank" links to prevent reverse tabnabbing.',
        },
      },
      create(context) {
        // The static string value of a JSX attribute, or null when the value
        // is dynamic (an expression the linter can't resolve) or absent.
        const staticAttributeValue = (attribute) => {
          const value = attribute.value;
          if (value == null) return null;
          if (value.type === "Literal" && typeof value.value === "string") {
            return value.value;
          }
          if (
            value.type === "JSXExpressionContainer" &&
            value.expression.type === "Literal" &&
            typeof value.expression.value === "string"
          ) {
            return value.expression.value;
          }
          return null;
        };

        const findAttribute = (openingElement, attributeName) =>
          openingElement.attributes.find(
            (attribute) =>
              attribute.type === "JSXAttribute" &&
              attribute.name?.name === attributeName,
          );

        return {
          JSXOpeningElement(node) {
            const targetAttribute = findAttribute(node, "target");
            if (!targetAttribute) return;
            if (staticAttributeValue(targetAttribute) !== "_blank") return;

            const relAttribute = findAttribute(node, "rel");
            if (!relAttribute) {
              context.report({ node: targetAttribute, messageId: "missing" });
              return;
            }

            const relValue = staticAttributeValue(relAttribute);
            // A dynamic rel expression can't be checked statically; leave it.
            if (relValue == null) return;
            if (!relValue.split(/\s+/).includes("noopener")) {
              context.report({ node: relAttribute, messageId: "missing" });
            }
          },
        };
      },
    },
    // Local rule: magazine article HTML (`html`/`caption`/`q` block fields) is
    // persisted UNSANITIZED on write — sanitization only happens on read, at
    // each individual `dangerouslySetInnerHTML` render call site, via
    // `sanitizeArticleHtml` (src/features/magazine/desk/editor/
    // sanitizeArticleHtml.ts). Nothing at the type level stops a future call
    // site from rendering that stored HTML raw and reopening a stored-XSS
    // hole, so this rule catches it at lint time instead. Scoped to
    // src/features/magazine/** only via the file-pattern override below (see
    // the bottom of this config) — this is deliberately NOT a blanket
    // "always sanitize dangerouslySetInnerHTML" rule, since other features
    // (e.g. SubprofileQR.tsx rendering trusted QR-library SVG output) have
    // legitimate unsanitized uses unrelated to user-authored content.
    "require-sanitized-article-html": {
      meta: {
        type: "problem",
        docs: {
          description:
            "In magazine article rendering, dangerouslySetInnerHTML's __html must be sanitized via sanitizeArticleHtml().",
        },
        messages: {
          unsanitized:
            "dangerouslySetInnerHTML here must render a value that has been passed through sanitizeArticleHtml() (src/features/magazine/desk/editor/sanitizeArticleHtml.ts) — article HTML is stored unsanitized on write, so every read-time render site is the only thing standing between it and stored XSS. If this is a different sanitizer or a pattern the rule doesn't recognize, don't just disable this lint locally — update local/require-sanitized-article-html in eslint.config.js with an explicit, reviewed exception.",
        },
        schema: [],
      },
      create(context) {
        const filename = context.filename;
        // Belt-and-suspenders: the config-level file-pattern override is what
        // actually scopes this rule to src/features/magazine/**, but check
        // here too in case the rule is ever enabled from elsewhere.
        if (!/[/\\]src[/\\]features[/\\]magazine[/\\]/.test(filename)) {
          return {};
        }

        const SANITIZE_FN = "sanitizeArticleHtml";
        const MAX_DEPTH = 6;

        const isSanitizeCall = (node) =>
          node?.type === "CallExpression" &&
          node.callee.type === "Identifier" &&
          node.callee.name === SANITIZE_FN;

        // A literal (e.g. the `""` fallback branch of `cond ? sanitizeArticleHtml(x) : ""`)
        // needs no sanitizing — it isn't derived from stored article content.
        const isSafeLiteral = (node) =>
          node?.type === "Literal" ||
          (node?.type === "TemplateLiteral" && node.expressions.length === 0);

        const resolveVariable = (identifierNode) => {
          let scope = context.sourceCode.getScope(identifierNode);
          while (scope) {
            const variable = scope.variables.find(
              (v) => v.name === identifierNode.name,
            );
            if (variable) return variable;
            scope = scope.upper;
          }
          return null;
        };

        // Top-level `return` statements directly inside a block body (not
        // descending into nested functions/blocks — a heuristic, not a full
        // prover, sufficient for the small useMemo-wrapper bodies this
        // codebase actually uses).
        const topLevelReturnArguments = (blockStatement) =>
          blockStatement.body
            .filter((statement) => statement.type === "ReturnStatement")
            .map((statement) => statement.argument);

        const expressionSanitizes = (node, depth) => {
          if (!node || depth > MAX_DEPTH) return false;
          if (isSanitizeCall(node)) return true;
          if (isSafeLiteral(node)) return true;

          if (node.type === "ConditionalExpression") {
            return (
              expressionSanitizes(node.consequent, depth + 1) &&
              expressionSanitizes(node.alternate, depth + 1)
            );
          }

          if (node.type === "LogicalExpression") {
            return (
              expressionSanitizes(node.left, depth + 1) &&
              expressionSanitizes(node.right, depth + 1)
            );
          }

          if (node.type === "CallExpression") {
            const calleeName =
              node.callee.type === "Identifier" ? node.callee.name : null;
            // Unwrap the common `useMemo(() => ..., deps)` / `useCallback(...)`
            // wrapper to check the function it wraps.
            if (calleeName === "useMemo" || calleeName === "useCallback") {
              return expressionSanitizes(node.arguments[0], depth + 1);
            }
            return false;
          }

          if (
            node.type === "ArrowFunctionExpression" ||
            node.type === "FunctionExpression"
          ) {
            if (node.body.type === "BlockStatement") {
              const returnArguments = topLevelReturnArguments(node.body);
              if (returnArguments.length === 0) return false;
              return returnArguments.every((argument) =>
                expressionSanitizes(argument, depth + 1),
              );
            }
            return expressionSanitizes(node.body, depth + 1);
          }

          if (node.type === "Identifier") {
            const variable = resolveVariable(node);
            const definition = variable?.defs?.[0];
            if (
              definition?.node?.type === "VariableDeclarator" &&
              definition.node.init
            ) {
              return expressionSanitizes(definition.node.init, depth + 1);
            }
            return false;
          }

          return false;
        };

        return {
          JSXAttribute(node) {
            if (node.name?.name !== "dangerouslySetInnerHTML") return;
            const value = node.value;
            if (value?.type !== "JSXExpressionContainer") return;
            const expression = value.expression;
            if (expression?.type !== "ObjectExpression") return;

            const htmlProperty = expression.properties.find(
              (property) =>
                property.type === "Property" &&
                ((property.key.type === "Identifier" &&
                  property.key.name === "__html") ||
                  (property.key.type === "Literal" &&
                    property.key.value === "__html")),
            );
            if (!htmlProperty) return;

            if (!expressionSanitizes(htmlProperty.value, 0)) {
              context.report({ node: htmlProperty, messageId: "unsanitized" });
            }
          },
        };
      },
    },
    "no-literal-string": {
      meta: {
        type: "problem",
        docs: {
          description:
            "Disallow user-facing string literals in JSX; route copy through t() or <Translation>.",
        },
        messages: {
          literal:
            "Hardcoded user-facing string. Move it to a catalog and use t() or <Translation>.",
        },
      },
      create(context) {
        // Attributes a screen reader or the user actually reads.
        const USER_FACING_ATTRS = new Set([
          "aria-label",
          "placeholder",
          "title",
          "alt",
        ]);
        // Two+ consecutive letters = prose. Skips punctuation, "·", "→", numbers.
        const PROSE = /[A-Za-z]{2,}/;
        return {
          JSXText(node) {
            if (PROSE.test(node.value)) {
              context.report({ node, messageId: "literal" });
            }
          },
          JSXAttribute(node) {
            if (!USER_FACING_ATTRS.has(node.name?.name)) return;
            const value = node.value;
            if (
              value?.type === "Literal" &&
              typeof value.value === "string" &&
              PROSE.test(value.value)
            ) {
              context.report({ node, messageId: "literal" });
            }
          },
        };
      },
    },
  },
};

export default defineConfig([
  globalIgnores(["dist", "coverage", ".superpowers"]),
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { local: localPlugin, "jsx-a11y": jsxA11y },
    extends: [
      js.configs.recommended,
      // Type-aware linting (parity with the backend, which runs
      // recommendedTypeChecked). This is what makes rules like
      // no-floating-promises / no-misused-promises possible — they need the
      // type checker to know a value is a Promise. Without it, floating
      // promises in this async-handler-heavy codebase went completely
      // undetected. See the rule tuning below for how the noisier
      // type-aware rules are handled.
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        // projectService resolves each file to the tsconfig that includes it
        // (tsconfig.app.json for src, tsconfig.test.json for the *.test files).
        // Files in no project (root config files, e2e, sw.ts) are handled by the
        // disableTypeChecked override block at the end of this config.
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // 0. Accessibility. Every jsx-a11y recommended rule, forced to "warn"
      //    (see jsxA11yWarnings above). Never "error" — it must not block CI
      //    while the existing tail is being triaged. Baseline at introduction:
      //    218 warnings, dominated by click-events-have-key-events (81) and
      //    no-static-element-interactions (68) — the same div-with-onClick
      //    pattern counted twice, so ~81 real sites, not 149.
      //    KNOWN FALSE POSITIVES: the `anchor-has-content` hits were the
      //    `<Translation components={{ a: <a href="…" /> }}>` idiom — those
      //    anchors are element *templates* that React clones with children at
      //    render time. The rule can't see that. Don't "fix" them by adding
      //    dummy children. (Current jsx-a11y no longer flags them: 0 hits.)
      //    UPDATE (2026-07-29): the 218/81/68 figures above are the historical
      //    introduction baseline. That tail has since been largely cleared.
      //    UPDATE (2026-08-04): the entire jsx-a11y tail was driven to ZERO
      //    (was 44 — 37 `control-has-associated-label` + 7 interaction rules —
      //    fixed with real accessible names where a control was genuinely
      //    unlabelled, and justified per-line `eslint-disable`s only where the
      //    rule misfires: `<Translation>` link-templates, APG carousels, a
      //    keyboard-dismissed dialog's stop-propagation onClick, table cells,
      //    a live stream with no caption source). Two gates hold it there:
      //    (1) the accessible-name + ARIA-correctness rules below are "error"
      //    (block via `pnpm lint`); (2) `pnpm lint:a11y` RATCHETS the total to
      //    BUDGET = 0 in scripts/report-a11y.mjs, run first in `pnpm build`, so
      //    ANY new warning from ANY jsx-a11y rule fails the build. Promote more
      //    rules to "error" here as you gain confidence they won't misfire.
      ...jsxA11yWarnings,
      // --- ARIA correctness + accessible names (graduated to "error") -------
      // These rules are all at zero and stay there: for a screen-reader-using
      // audience, a bad ARIA attribute or an image with no text alternative is
      // a correctness bug, not stylistic debt. Erroring them means a new
      // violation blocks CI the same way a type error does. `alt-text` guards
      // <img>/<area>/<input type=image> accessible names; the `aria-*` family
      // guards that ARIA props/values/roles are real and valid; the two
      // `role-*-aria-*` rules guard that an explicit role has (and only has) its
      // allowed ARIA props. Promote further rules here as each is driven to zero.
      "jsx-a11y/alt-text": "error",
      "jsx-a11y/aria-activedescendant-has-tabindex": "error",
      "jsx-a11y/aria-props": "error",
      "jsx-a11y/aria-proptypes": "error",
      "jsx-a11y/aria-role": "error",
      "jsx-a11y/aria-unsupported-elements": "error",
      "jsx-a11y/role-has-required-aria-props": "error",
      "jsx-a11y/role-supports-aria-props": "error",
      // --- Forms accessibility gate (WCAG 1.3.1 / 4.1.2) -------------------
      // The forms sweep drove every visible `<label>` to an associated control
      // (htmlFor+id, wrapping, or a converted div→label), and every otherwise
      // label-less input/select/textarea to an `aria-label`. `label-has-
      // associated-control` (which DOES resolve htmlFor→id) is now at zero, so
      // it graduates from "warn" to "error": a new visible label that isn't
      // wired to a control now blocks CI. This is the anti-regression gate for
      // the forms work — a developer who adds a `<label>` must associate it.
      "jsx-a11y/label-has-associated-control": "error",
      // Complementary control-side check, at "warn". IMPORTANT: this rule cannot
      // resolve a `<label htmlFor="x">` + `<input id="x">` pairing across
      // elements — it only sees self-labelling (aria-label / title / nested
      // text). With `input`/`textarea` un-ignored it reports ~550 false
      // positives on inputs that ARE correctly labelled via htmlFor. So we keep
      // the plugin's default `ignoreElements` (input, textarea, audio, canvas,
      // embed, video, tr): the label-side gate above covers those, while this
      // catches the OTHER controls — icon-only `<button>`/`<a>` with no text —
      // going forward. Do not un-ignore input/textarea here.
      //
      // NOTE: the ignore list must be passed EXPLICITLY. The rule's own schema
      // default for `ignoreElements` is `[]`, not the list the *recommended*
      // config ships — so configuring this as a bare `"warn"` would silently
      // un-ignore input/textarea and re-introduce the ~550 htmlFor/id false
      // positives described above. The options below are the recommended set.
      "jsx-a11y/control-has-associated-label": [
        "warn",
        controlHasAssociatedLabelOptions,
      ],
      // --- Type-aware rules (from recommendedTypeChecked) ------------------
      // The two promise-safety rules are the reason type-aware linting was
      // turned on. Both have been driven to zero and are hard errors: a
      // floating promise in a React handler swallows rejections silently, and
      // an async function passed where a void one is expected (onClick, form
      // handlers) is the same bug wearing a different hat. Keep them at zero.
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
      // any-typed access. Mirrors the backend's tuning exactly: `any` itself is
      // allowed (too much untyped third-party surface to ban outright), and the
      // "unsafe-*" family that flags reads/calls THROUGH an `any` stays visible
      // as a warning rather than blocking CI. Promote as the tail is typed out.
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unsafe-argument": "warn",
      "@typescript-eslint/no-unsafe-assignment": "warn",
      "@typescript-eslint/no-unsafe-member-access": "warn",
      "@typescript-eslint/no-unsafe-call": "warn",
      "@typescript-eslint/no-unsafe-return": "warn",
      // Lower-value type-aware rules kept as warnings (baselines at
      // introduction: no-unnecessary-type-assertion ~46, require-await ~30,
      // no-base-to-string ~11). Real but not correctness-critical; surfaced,
      // not gated. no-unnecessary-type-assertion is deliberately NOT an error:
      // its autofix is unreliable here because eslint's bundled TypeScript and
      // the build's TypeScript disagree on a few load-bearing assertions (e.g.
      // mapbox GeoJSONSource casts in useLisbonMap.ts that `tsc -b` requires but
      // eslint reports as redundant). Warn, review by hand, don't auto-strip.
      "@typescript-eslint/no-unnecessary-type-assertion": "warn",
      "@typescript-eslint/require-await": "warn",
      "@typescript-eslint/no-base-to-string": "warn",
      // A `T | unknown` union collapses to `unknown` (one real hit today:
      // AppErrorEnvelope.details in shared/contracts/errors.ts). A legit smell,
      // but it lives in a shared API contract where tightening the type could
      // ripple to every consumer — surface it, don't gate on it.
      "@typescript-eslint/no-redundant-type-constituents": "warn",
      // Underscore-prefixed args/vars are intentional throwaways.
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Conventions from CLAUDE.md, enforced in CI:
      // 1. Icons over emoji (hard error — protects the icon sweep).
      "local/no-emoji": "error",
      // 1a. Icons over technical/geometric/enclosed glyphs (⏱ ▸ ⓘ). Also a hard
      //     error: five known sites are exempted by name at the bottom of this
      //     config, so everything else is held at zero and new code cannot add
      //     one. See the GLYPH_ICON comment for the two blocks (× and the
      //     arrows) that were measured and deliberately left out.
      "local/no-glyph-icon": "error",
      // 1b. Reverse-tabnabbing hardening: target="_blank" links must carry
      //     rel="noopener noreferrer". Hard error — the codebase is at zero
      //     violations (every occurrence was audited), so a new blank-target
      //     link without noopener blocks CI. Dynamic target/rel expressions
      //     the rule can't resolve statically are left alone, so no per-file
      //     overrides are needed.
      "local/require-noopener-on-blank": "error",
      // 2. Components stay small, and this is now a hard error. The tree is at
      //    ZERO violations as of 2026-09-01, so the rule is self-maintaining:
      //    a function that grows past 200 lines fails lint rather than adding
      //    to a warning pile nobody reads. The `component-decomposition` skill
      //    covers the split when you hit it.
      //
      //    History, so nobody has to re-derive it: the promotion was blocked
      //    for months behind four oversized components. Two (useModToolsActions
      //    at 208, ReviewStep at 202) cleared during the section-6 frontend
      //    build; the last two (GlossaryPage 208, LegalPage 215) were
      //    decomposed on 2026-09-01, which is what let this flip.
      "max-lines-per-function": [
        "error",
        { max: 200, skipBlankLines: true, skipComments: true, IIFEs: true },
      ],
      // 3. Design tokens, not hardcoded hex, in inline styles. Warn for now.
      "no-restricted-syntax": [
        "warn",
        {
          selector:
            "JSXAttribute[name.name='style'] Literal[value=/#[0-9a-fA-F]{3,6}/]",
          message:
            "Use a design token (var(--…)) instead of a hardcoded hex colour in inline styles.",
        },
      ],
      // 4. Fast-refresh export purity. Fires on our deliberate "provider + useXxx
      //    hook in one file" convention (every provider) and on data/helper files
      //    that export a component alongside a constant. It's a dev-HMR concern,
      //    not correctness — warn (visible) rather than block CI. Promote to error
      //    if/when hooks are split into their own modules.
      "react-refresh/only-export-components": "warn",
      // 5. setState-in-effect: the remaining hits are intentional timer/animation
      //    patterns guarded by a cleanup (e.g. swap → setTimeout → reset). Warn
      //    until each is reviewed; keep it on the radar without blocking CI.
      "react-hooks/set-state-in-effect": "warn",
      // 6. User-facing copy should resolve through the i18n catalogs. WARN, not
      //    error, and it can never reach zero — by design. The rule flags any
      //    JSXText with two+ letters, so it cannot tell chrome from the content
      //    the scope rule deliberately keeps in English (brand names, member
      //    bios, article bodies, curator quotes — anything live mode fetches;
      //    see docs/i18n/sweep-agent-brief.md §1). Cinema, for instance, is
      //    fully swept yet still reports ~329 hits, all of them legitimate.
      //    So: treat it as a prompt to ask "is this chrome or content?" on new
      //    code, not as a gate. The real gates are `tsc` and parity.test.ts.
      "local/no-literal-string": "warn",
    },
  },
  // Demo/mock content catalogs. `*.data.ts(x)` and `*.mock.ts(x)` are the
  // colocated fixtures that paint demo mode: track titles, artist bios, film
  // synopses, glossary entries, partner blurbs. Under the scope rule in
  // docs/i18n/extraction-brief.md §1 every one of those strings is CONTENT — in
  // live mode the same component fetches it from the API — so none of it may be
  // translated. The rule can't tell chrome from content (it flags any JSXText
  // with two+ letters), so it reported ~1650 hits here that were all correct as
  // written, drowning the genuine chrome findings in the rest of the tree.
  // Scoped off here so a scan surfaces only strings that CAN be acted on. Chrome
  // does not belong in a data file in the first place; if one grows a label or a
  // button, that label belongs in the component that renders it.
  {
    files: ["**/*.data.{ts,tsx}", "**/*.mock.{ts,tsx}"],
    rules: { "local/no-literal-string": "off" },
  },
  // Country-flag emojis (🇵🇹 🇪🇸 …) have no react-icons equivalent — exempt these files.
  {
    files: [
      "src/features/settings/sessions.data.tsx",
      "src/features/marketing/cities.data.tsx",
      "src/features/marketing/CitiesPage.tsx",
      "src/features/marketing/CitiesLiveCards.tsx",
    ],
    rules: { "local/no-emoji": "off" },
  },
  // Message reactions ARE emoji by design (WhatsApp/Slack-style ❤️😂👍) — the
  // glyphs are the feature's data, not chrome, so react-icons doesn't apply.
  // The admin Marketing messages demo seed mirrors staff-written outreach copy
  // word for word (the backend seed is the source). Its 💙 🫶 😊 are part of
  // the message a person sends, the same as reactions above, so react-icons
  // does not apply. Scoped to the two seed data files; the page code stays
  // guarded.
  {
    files: [
      "src/features/admin/marketingMessages/marketingMessages.seed.ts",
      "src/features/admin/marketingMessages/marketingMessagesColdApproach.seed.ts",
    ],
    rules: { "local/no-emoji": "off" },
  },
  {
    files: ["src/features/messages/reactionKeys.ts"],
    rules: { "local/no-emoji": "off" },
  },
  // Same argument, one file over: the composer's emoji picker is a grid OF
  // emoji, so its dataset (generated by scripts/generate-emoji-data.mjs from
  // emojibase-data) is the feature's data, not chrome, and react-icons has
  // nothing to offer it. `**/*.data.{ts,tsx}` above already exempts it from
  // `local/no-literal-string`.
  //
  // `local/no-glyph-icon` comes off here too, and ONLY here. 27 of the 1,914
  // entries sit in the GLYPH_ICON blocks because Unicode put them there:
  // ⌚ ⌛ ⏰ ⏳ ⏱ ⏲ ⌨ in Miscellaneous Technical, the media transport set
  // (▶ ◀ ⏩ ⏪ ⏭ ⏮ ⏯ ⏸ ⏹ ⏺ ⏏ ⏫ ⏬) split across it and Geometric Shapes, the six
  // square glyphs, and Ⓜ in Enclosed Alphanumerics. Every one is a real emoji
  // carrying U+FE0F, picked from a grid and sent in a message. The rule is
  // right about a ⏱ standing in for a duration icon on a meta pill; it has
  // nothing to say about the emoji a person chose to type.
  {
    files: ["src/features/messages/emoji.data.ts"],
    rules: { "local/no-emoji": "off", "local/no-glyph-icon": "off" },
  },
  // The five glyph-as-icon sites that predate `local/no-glyph-icon` (measured
  // 2026-08-31). Each is a real violation the rule is right about, and each
  // lives in a file this sweep did not own. Replace the glyph with a
  // react-icons component, then DELETE that file's line here. The rule is a
  // hard error everywhere else, so these entries are the entire remaining debt:
  //   en/studio.ts, pt/studio.ts        ▸ used as a chevron in a step label
  //   en/marketing.ts, pt/marketing.ts  ⓘ used as an info marker
  //   TransHealthcareSections.tsx       ⏱ used as a duration icon on a meta pill
  // `local/no-emoji` deliberately stays ON for all five: this exemption is for
  // the glyph blocks only, not a licence to add emoji to a catalog.
  {
    files: [
      "src/shared/i18n/catalogs/en/studio.ts",
      "src/shared/i18n/catalogs/pt/studio.ts",
      "src/shared/i18n/catalogs/en/marketing.ts",
      "src/shared/i18n/catalogs/pt/marketing.ts",
      "src/features/resources/TransHealthcareSections.tsx",
    ],
    rules: { "local/no-glyph-icon": "off" },
  },
  // Magazine article HTML is stored unsanitized and only sanitized at each
  // render call site (see the rule's own doc comment above, next to
  // "no-literal-string" in localPlugin). Scoped here, NOT added to the
  // repo-wide rules block above — this must not become a blanket
  // "always sanitize dangerouslySetInnerHTML" rule, since legitimate
  // unsanitized uses exist elsewhere (e.g. SubprofileQR.tsx's trusted
  // QR-library SVG output).
  {
    files: ["src/features/magazine/**/*.{ts,tsx}"],
    rules: { "local/require-sanitized-article-html": "error" },
  },
  // routes.tsx is a flat route registry, not a component — the line limit doesn't apply.
  {
    files: ["src/app/routes.tsx"],
    rules: { "max-lines-per-function": "off" },
  },
  // Boot-path storage safety. `AuthProvider`, `DemoModeProvider`,
  // `DisplayModeProvider`, `I18nProvider`, `NavModeProvider` and `ThemeProvider`
  // all compose into `RootProviders`, which WRAPS the app `<ErrorBoundary>`, and
  // `detectLanguage()` runs inside a render-phase state initializer. A raw
  // `localStorage` access throws `SecurityError` in a browser configured to
  // block site data (Safari "Block all cookies", enterprise policy, some
  // private-mode sandboxes) — and a throw up there white-screens the entire app
  // before anything can catch it. `safeStorage` degrades to "no persisted
  // value" instead. Scoped to the boot path: providers below the boundary and
  // feature code are free to use their own guarded access.
  {
    files: [
      "src/app/providers/AuthProvider.tsx",
      "src/app/providers/DisplayModeProvider.tsx",
      "src/app/providers/I18nProvider.tsx",
      "src/app/providers/NavModeProvider.tsx",
      "src/app/providers/ThemeProvider.tsx",
      "src/app/providers/useDemoSession.ts",
      "src/shared/i18n/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-properties": [
        "error",
        {
          object: "localStorage",
          message:
            "Use `safeStorage` from src/shared/storage/safeStorage — this file runs above the app ErrorBoundary, where a blocked-storage throw white-screens the app.",
        },
        {
          object: "window",
          property: "localStorage",
          message:
            "Use `safeStorage` from src/shared/storage/safeStorage — this file runs above the app ErrorBoundary, where a blocked-storage throw white-screens the app.",
        },
      ],
    },
  },
  // Files outside every tsconfig project — root config files, Playwright e2e,
  // and the webworker sw.ts (excluded from tsconfig.app for its own lib). The
  // type-aware parser can't resolve them to a project, so turn projectService
  // off here and drop the type-checked rules for these files only. They keep
  // all the syntactic rules.
  {
    files: ["*.config.ts", "e2e/**/*.ts", "src/sw.ts"],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: {
      parserOptions: { projectService: false, program: null },
    },
  },
  // Prettier, LAST so it wins. Two things in one entry (the plugin's own
  // `recommended` bundle): `eslint-config-prettier` switches off every
  // stylistic rule above that could disagree with Prettier, and
  // `prettier/prettier` turns "this file is not Prettier-formatted" into an
  // ESLint ERROR. It has to stay the final element — anything after it could
  // re-enable a rule that fights the formatter.
  //
  // This mirrors the backend (queerpulse-backend/eslint.config.mjs), which has
  // always run Prettier this way. The frontend previously shipped Prettier as
  // a standalone `pnpm format` nobody ran, so ~1876 files had drifted out of
  // format with nothing to catch it. `pnpm lint` now catches it, and
  // `pnpm lint:fix` / `pnpm format` fix it.
  eslintPluginPrettierRecommended,
]);
