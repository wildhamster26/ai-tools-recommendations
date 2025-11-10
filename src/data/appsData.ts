export interface AppLink {
  primary?: string;
  [key: string]: string | undefined; // for MS, ES, etc.
}

export interface AppItem {
  name: string;
  tutorialLink?: string;
  links?: AppLink;
  type: "category" | "app" | "feature";
  children?: AppItem[];
}

export const appsData: AppItem[] = [
  {
    "name": "Single Sign On",
    "tutorialLink": "https://resources.finalsite.net/images/v1633930084/wabedu/qhzna2q85quvtmkbhnpx/ParentSSOProcessFlow.pdf",
    "links": {
      "primary": "https://myapps.microsoft.com/"
    },
    "type": "category",
    "children": [
      {
        "name": "WAB Learns",
        "links": {
          "primary": "https://learn.wab.edu/learn"
        },
        "type": "app",
        "children": [
          {
            "name": "Library",
            "links": {
              "primary": "https://learn.wab.edu/ws/libtech"
            },
            "type": "feature"
          }
        ]
      },
      {
        "name": "Parent Portal",
        "links": {
          "primary": "https://parents.wab-edu.cn/"
        },
        "type": "app",
        "children": [
          { "name": "calendars", "links": { "primary": "https://parents.wab-edu.cn/get-involved/calendars" }, "type": "feature" },
          { "name": "policies", "links": { "primary": "https://parents.wab-edu.cn/information/policies" }, "type": "feature" },
          { "name": "staff directory", "links": { "primary": "https://parents.wab-edu.cn/daily-life/staff-directory" }, "type": "feature" },
          { "name": "health info", "links": { "primary": "https://parents.wab-edu.cn/daily-life/health-service" }, "type": "feature" },
          { "name": "WAB Weekly", "links": { "primary": "https://parents.wab-edu.cn/wab-weekly" }, "type": "feature" },
          { "name": "special email archive", "links": { "primary": "https://parents.wab-edu.cn/latest-news/special-email-archives" }, "type": "feature" },
          { "name": "attendance", "links": { "primary": "https://parents.wab-edu.cn/daily-life/attendance" }, "type": "feature" }
        ]
      },
      {
        "name": "MyTime (HS)",
        "type": "app",
        "children": [
          { "name": "class feedback", "type": "feature" },
          { "name": "assignments", "type": "feature" },
          { "name": "reports", "type": "feature" },
          { "name": "timetables", "type": "feature" }
        ]
      },
      {
        "name": "Vidigami",
        "type": "app",
        "children": [
          { "name": "photos sharing platform", "links": { "primary": "https://accounts.vidigami.com/" }, "type": "feature" },
          { "name": "albums", "type": "feature" }
        ]
      },
      {
        "name": "PickATime",
        "type": "app",
        "children": [
          {
            "name": "parent, student, teacher conferences booking system",
            "links": {
              "MS": "https://pickatime.com/ui/events?azuressodone=on&vendorID=11603306",
              "ES": "https://pickatime.com/ui/events?azuressodone=on&vendorID=11606952"
            },
            "type": "feature"
          }
        ]
      },
      {
        "name": "SchoolsBuddy",
        "type": "app",
        "children": [
          { "name": "WABX sports and activity sign-up (ASA)", "links": { "primary": "https://wabx.schoolsbuddy.cn/" }, "type": "feature" }
        ]
      },
      {
        "name": "PowerSchool",
        "type": "app",
        "children": [
          { "name": "portal", "links": { "primary": "https://ps.wab-edu.cn/" }, "type": "feature" }
        ]
      }
    ]
  },
  {
    "name": "WAB Mobile Connect",
    "tutorialLink": "https://www.wab-edu.cn/wab-mobile-connect",
    "type": "app",
    "children": [
      { "name": "events", "type": "feature" },
      { "name": "student absences", "type": "feature" },
      { "name": "bus changes", "type": "feature" },
      { "name": "report cards", "type": "feature" },
      { "name": "trip permissions", "type": "feature" },
      { "name": "health info", "type": "feature" },
      { "name": "parent ID cards", "type": "feature" },
      { "name": "staff directory", "type": "feature" },
      { "name": "WAB Weekly", "type": "feature" },
      { "name": "special email archive", "type": "feature" },
      { "name": "MAP results", "type": "feature" }
    ]
  },
  {
    "name": "Toddle (ES + MS)",
    "tutorialLink": "https://learn.wab.edu/EdTech/Parents/Toddle",
    "links": { "primary": "https://web.toddleapp.cn/" },
    "type": "app",
    "children": [
      { "name": "classroom learning", "type": "feature" },
      { "name": "activities", "type": "feature" },
      { "name": "assignments", "type": "feature" }
    ]
  },
  {
    "name": "Sodexo",
    "tutorialLink": "https://parents.wab-edu.cn/daily-life/food-service",
    "type": "app",
    "children": [
      { "name": "top up", "type": "feature" },
      { "name": "menu", "type": "feature" },
      { "name": "nutrition", "type": "feature" }
    ]
  }
];
