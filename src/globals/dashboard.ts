import type { CollectionConfig, GlobalConfig } from "payload";
import { anyone, loggedIn, words } from "../collections/shared.ts";

export const Branding: GlobalConfig = {
  slug: "branding",
  label: { en: "Branding", ar: "الهوية" },
  admin: {
    group: { en: "Configuration", ar: "الإعدادات" },
    description: {
      en: "Name, icon and photos of the dashboard; shown before sign-in too.",
      ar: "اسم لوحة التحكم وأيقونتها وصورها؛ تظهر قبل تسجيل الدخول أيضًا.",
    },
  },
  access: { read: anyone, update: loggedIn },
  fields: [
    {
      name: "name",
      type: "text",
      label: { en: "Name", ar: "الاسم" },
      required: true,
      defaultValue: "Dashboard",
      admin: {
        description: {
          en: "Shown in the browser tab, the sidebar and the login page.",
          ar: "يظهر في تبويب المتصفح والشريط الجانبي وصفحة الدخول.",
        },
        placeholder: { en: "e.g. OmniSaaS", ar: "مثال: OmniSaaS" },
      },
    },
    {
      name: "description",
      type: "textarea",
      label: { en: "Description", ar: "الوصف" },
      admin: {
        description: {
          en: "One line about the business, used for search results and link previews.",
          ar: "سطر واحد عن العمل، يُستخدم في نتائج البحث ومعاينات الروابط.",
        },
        placeholder: {
          en: "e.g. One place to run every website you own.",
          ar: "مثال: مكان واحد لإدارة كل مواقعك.",
        },
      },
    },
    {
      name: "icon",
      type: "text",
      label: { en: "Icon", ar: "الأيقونة" },
      defaultValue: "grid",
      admin: {
        description: {
          en: "An icon name from the design system, such as grid, cube or globe.",
          ar: "اسم أيقونة من نظام التصميم، مثل grid أو cube أو globe.",
        },
        placeholder: { en: "e.g. grid", ar: "مثال: grid" },
      },
    },
    {
      name: "loginIntro",
      type: "textarea",
      localized: true,
      label: { en: "Line on the login page", ar: "سطر صفحة الدخول" },
      admin: {
        description: {
          en: "A welcome line shown above the sign-in form.",
          ar: "سطر ترحيب يظهر فوق نموذج تسجيل الدخول.",
        },
        placeholder: {
          en: "e.g. Sign in to update your websites.",
          ar: "مثال: سجّل الدخول لتحديث مواقعك.",
        },
      },
    },
    {
      name: "poweredBy",
      type: "text",
      label: { en: "Footer: powered by", ar: "التذييل: مشغَّل بواسطة" },
      admin: {
        description: { en: "Credit line in the footer of the login page.", ar: "سطر الإشادة في تذييل صفحة الدخول." },
        placeholder: { en: "e.g. Powered by SaaSTEMLY", ar: "مثال: Powered by SaaSTEMLY" },
      },
    },
    {
      name: "backgrounds",
      type: "array",
      label: { en: "Background photos", ar: "صور الخلفية" },
      admin: { description: { en: "Login page photos, one row each.", ar: "صور صفحة الدخول، صف لكل صورة." } },
      custom: {
        about: {
          en: "Paths are below the site root without .jpg. Each photo needs a -thumb.jpg next to it.",
          ar: "المسارات تحت جذر الموقع بدون .jpg. تحتاج كل صورة ملف -thumb.jpg بجانبها.",
        },
      },
      fields: [
        {
          name: "path",
          type: "text",
          label: { en: "Path", ar: "المسار" },
          required: true,
          admin: {
            description: { en: "Where the photo lives, without .jpg.", ar: "مكان الصورة، بدون .jpg." },
            placeholder: { en: "e.g. backgrounds/waves", ar: "مثال: backgrounds/waves" },
          },
        },
        {
          name: "label",
          type: "text",
          label: { en: "Label", ar: "التسمية" },
          localized: true,
          required: true,
          admin: {
            description: { en: "Caption naming what the photo shows.", ar: "تعليق يوضح ما تعرضه الصورة." },
            placeholder: { en: "e.g. Ocean waves", ar: "مثال: أمواج المحيط" },
          },
        },
      ],
    },
    {
      name: "backgroundCredit",
      type: "text",
      label: { en: "Photo credit", ar: "حقوق الصور" },
      admin: {
        description: { en: "Who took the background photos.", ar: "من التقط صور الخلفية." },
        placeholder: { en: "e.g. Photos by Unsplash contributors", ar: "مثال: صور من مساهمي Unsplash" },
      },
    },
  ],
};

export const GuideTopics: CollectionConfig = {
  slug: "guide-topics",
  labels: { singular: { en: "Guide topic", ar: "موضوع الدليل" }, plural: { en: "Guide topics", ar: "موضوعات الدليل" } },
  admin: {
    useAsTitle: "topic",
    defaultColumns: ["topic", "keywords"],
    group: { en: "Configuration", ar: "الإعدادات" },
    description: {
      en: "How the platform works, in short sections the helper looks up and quotes.",
      ar: "كيف تعمل المنصة، في أقسام قصيرة يبحث فيها المساعد ويقتبس منها.",
    },
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: "topic",
      type: "text",
      label: { en: "Topic", ar: "الموضوع" },
      localized: true,
      required: true,
      admin: {
        description: { en: "The section title the helper quotes.", ar: "عنوان القسم الذي يقتبسه المساعد." },
        placeholder: { en: "e.g. How replacing works", ar: "مثال: كيف يعمل الاستبدال" },
      },
    },
    {
      name: "keywords",
      type: "text",
      label: { en: "Keywords", ar: "الكلمات المفتاحية" },
      admin: {
        description: { en: "Words people use when they ask about it.", ar: "كلمات يستخدمها الناس عند السؤال عنه." },
        placeholder: { en: "e.g. replace, photo, website", ar: "مثال: استبدال، صورة، موقع" },
      },
    },
    {
      name: "text",
      type: "textarea",
      label: { en: "Text", ar: "النص" },
      localized: true,
      required: true,
      admin: {
        rows: 6,
        description: { en: "The explanation, in short plain sentences.", ar: "الشرح، في جمل قصيرة بسيطة." },
        placeholder: {
          en: "e.g. A new version goes live as soon as you upload it.",
          ar: "مثال: تُنشر النسخة الجديدة فور رفعها.",
        },
      },
    },
  ],
};

export const Tours: CollectionConfig = {
  slug: "tours",
  labels: { singular: { en: "Tour", ar: "جولة" }, plural: { en: "Tours", ar: "الجولات" } },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "summary"],
    group: { en: "Configuration", ar: "الإعدادات" },
    description: {
      en: "Guided tours, started from the side panel. A step can sign in as another user, open a page and click.",
      ar: "جولات إرشادية تبدأ من اللوحة الجانبية. يمكن للخطوة تسجيل الدخول كمستخدم آخر وفتح صفحة والنقر.",
    },
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: "title",
      type: "text",
      label: { en: "Title", ar: "العنوان" },
      localized: true,
      required: true,
      admin: {
        description: { en: "The tour's name in the side panel.", ar: "اسم الجولة في اللوحة الجانبية." },
        placeholder: { en: "e.g. Replace a photo", ar: "مثال: استبدال صورة" },
      },
    },
    {
      name: "summary",
      type: "text",
      label: { en: "Summary", ar: "الملخص" },
      localized: true,
      required: true,
      admin: {
        description: { en: "One line saying what the tour teaches.", ar: "سطر واحد عمّا تعلّمه الجولة." },
        placeholder: {
          en: "e.g. Swap a photo on your site.",
          ar: "مثال: بدّل صورة على موقعك.",
        },
      },
    },
    {
      name: "steps",
      type: "array",
      label: { en: "Steps", ar: "الخطوات" },
      admin: {
        initCollapsed: true,
        description: { en: "The tour's steps, shown in order.", ar: "خطوات الجولة، بالترتيب." },
      },
      fields: [
        {
          name: "title",
          type: "text",
          label: { en: "Title", ar: "العنوان" },
          localized: true,
          required: true,
          admin: {
            description: { en: "A short heading for this step.", ar: "عنوان قصير لهذه الخطوة." },
            placeholder: { en: "e.g. Open your projects", ar: "مثال: افتح مشاريعك" },
          },
        },
        {
          name: "body",
          type: "textarea",
          label: { en: "Body", ar: "النص" },
          localized: true,
          required: true,
          admin: {
            description: { en: "What to notice or do in this step.", ar: "ما يُلاحظ أو يُفعل في هذه الخطوة." },
            placeholder: {
              en: "e.g. Each website you own is listed here.",
              ar: "مثال: كل موقع تملكه مدرج هنا.",
            },
          },
        },
        {
          type: "row",
          fields: [
            {
              name: "as",
              type: "text",
              label: { en: "Sign in as (user id)", ar: "تسجيل الدخول باسم (معرّف المستخدم)" },
              admin: {
                width: "33%",
                description: { en: "Switch to this user first.", ar: "التبديل إلى هذا المستخدم أولًا." },
                placeholder: { en: "e.g. lh", ar: "مثال: lh" },
              },
            },
            {
              name: "go",
              type: "text",
              label: { en: "Go to path", ar: "الانتقال إلى المسار" },
              admin: {
                width: "33%",
                description: { en: "Page to open for this step.", ar: "الصفحة التي تُفتح في هذه الخطوة." },
                placeholder: { en: "e.g. /collections/projects", ar: "مثال: /collections/projects" },
              },
            },
            {
              name: "open",
              type: "select",
              options: [
                { value: "aside", label: { en: "aside", ar: "اللوحة الجانبية" } },
                { value: "nav", label: { en: "nav", ar: "التنقل" } },
              ],
              label: { en: "Open column", ar: "فتح عمود" },
              admin: {
                width: "33%",
                description: { en: "Side column to open.", ar: "العمود الجانبي الذي يُفتح." },
                placeholder: words({ en: "Pick a column", ar: "اختر عمودًا" }),
              },
            },
          ],
        },
        {
          type: "row",
          fields: [
            {
              name: "click",
              type: "text",
              localized: true,
              label: { en: "Click the button with text", ar: "النقر على الزر الذي نصه" },
              admin: {
                width: "66%",
                description: { en: "Button label to press.", ar: "نص الزر المطلوب الضغط عليه." },
                placeholder: { en: "e.g. Replace a file", ar: "مثال: استبدال ملف" },
              },
            },
            {
              name: "wait",
              type: "number",
              label: { en: "Wait (ms)", ar: "الانتظار (ملّي ثانية)" },
              admin: {
                width: "33%",
                description: { en: "Pause after the step, in milliseconds.", ar: "التوقف بعد الخطوة، بالملّي ثانية." },
                placeholder: { en: "e.g. 800", ar: "مثال: 800" },
              },
            },
          ],
        },
        {
          name: "target",
          type: "group",
          label: { en: "Spotlight", ar: "التسليط" },
          admin: {
            description: { en: "Which element to highlight in this step.", ar: "العنصر المطلوب إبرازه في هذه الخطوة." },
          },
          fields: [
            {
              name: "text",
              type: "text",
              localized: true,
              label: { en: "Element with text", ar: "عنصر بنص" },
              admin: {
                description: { en: "Text the highlighted element contains.", ar: "النص الذي يحتويه العنصر المُبرز." },
                placeholder: { en: "e.g. Recent replacements", ar: "مثال: الاستبدالات الأخيرة" },
              },
            },
            {
              name: "sel",
              type: "text",
              label: { en: "CSS selector (default: a card)", ar: "محدِّد CSS (الافتراضي: بطاقة)" },
              admin: {
                description: {
                  en: "A CSS selector, used when text is not enough.",
                  ar: "محدِّد CSS، يُستخدم عندما لا يكفي النص.",
                },
                placeholder: { en: "e.g. #replace", ar: "مثال: #replace" },
              },
            },
          ],
        },
      ],
    },
  ],
};
