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
    "name": "apps.singleSignOn",
    "tutorialLink": "https://resources.finalsite.net/images/v1633930084/wabedu/qhzna2q85quvtmkbhnpx/ParentSSOProcessFlow.pdf",
    "links": {
      "primary": "https://myapps.microsoft.com/"
    },
    "type": "category",
    "children": [
      {
        "name": "apps.wabLearns",
        "links": {
          "primary": "https://learn.wab.edu/learn"
        },
        "type": "app",
        "children": [
          {
            "name": "apps.library",
            "links": {
              "primary": "https://learn.wab.edu/ws/libtech"
            },
            "type": "feature"
          }
        ]
      },
      {
        "name": "apps.parentPortal",
        "links": {
          "primary": "https://parents.wab-edu.cn/"
        },
        "type": "app",
        "children": [
          { "name": "apps.calendars", "links": { "primary": "https://parents.wab-edu.cn/get-involved/calendars" }, "type": "feature" },
          { "name": "apps.policies", "links": { "primary": "https://parents.wab-edu.cn/information/policies" }, "type": "feature" },
          { "name": "apps.staffDirectory", "links": { "primary": "https://parents.wab-edu.cn/daily-life/staff-directory" }, "type": "feature" },
          { "name": "apps.healthInfo", "links": { "primary": "https://parents.wab-edu.cn/daily-life/health-service" }, "type": "feature" },
          { "name": "apps.wabWeekly", "links": { "primary": "https://parents.wab-edu.cn/wab-weekly" }, "type": "feature" },
          { "name": "apps.specialEmailArchive", "links": { "primary": "https://parents.wab-edu.cn/latest-news/special-email-archives" }, "type": "feature" },
          { "name": "apps.attendance", "links": { "MS": "https://web.toddleapp.cn/", "HS": "https://mytime.wab-edu.cn/", "ES": "https://ps.wab-edu.cn/" }, "type": "feature" }
        ]
      },
      {
        "name": "apps.myTimeHS",
        "type": "app",
        "children": [
          { "name": "apps.classFeedback", "links": { "MS": "https://web.toddleapp.cn/", "HS": "https://mytime.wab-edu.cn/" }, "type": "feature" },
          { "name": "apps.assignments", "links": { "primary": "https://mytime.wab-edu.cn/" }, "type": "feature" },
          { "name": "apps.timetables", "links": { "MS": "https://web.toddleapp.cn/", "HS": "https://mytime.wab-edu.cn/" }, "type": "feature" }
        ]
      },
      {
        "name": "apps.vidigami",
        "type": "app",
        "children": [
          { "name": "apps.photosSharingPlatform", "links": { "primary": "https://accounts.vidigami.com/" }, "type": "feature" },
          { "name": "apps.albums", "links": { "primary": "https://accounts.vidigami.com/" },  "type": "feature" }
        ]
      },
      {
        "name": "apps.pickATime",
        "type": "app",
        "children": [
          {
            "name": "apps.parentStudentTeacherConferences",
            "links": {
              "MS": "https://pickatime.com/ui/events?vendorID=11603306",
              "ES": "https://pickatime.com/ui/events?vendorID=11606952",
            },
            "type": "feature"
          }
        ]
      },
      {
        "name": "apps.schoolsBuddy",
        "type": "app",
        "children": [
          { "name": "apps.wabxSportsAndActivity", "links": { "primary": "https://wabx.schoolsbuddy.cn/" }, "type": "feature" }
        ]
      },
      {
        "name": "apps.powerSchool",
        "type": "app",
        "children": [
          { "name": "apps.portal", "links": { "primary": "https://parents.wab-edu.cn/" }, "type": "feature" }
        ]
      }
    ]
  },
  {
    "name": "apps.wabMobileConnect",
    "tutorialLink": "https://www.wab-edu.cn/wab-mobile-connect",
    "type": "app",
    "children": [
      { "name": "apps.events", "type": "feature" },
      { "name": "apps.studentAbsences", "type": "feature" },
      { "name": "apps.busChanges", "type": "feature" },
      { "name": "apps.reportCards", "links": { "ES": "https://www.wab-edu.cn/wab-mobile-connect", "HS": "https://www.wab-edu.cn/wab-mobile-connect", "MS": "https://web.toddleapp.cn/" }, "type": "feature" },
      { "name": "apps.tripPermissions", "type": "feature" },
      { "name": "apps.healthInfo", "type": "feature" },
      { "name": "apps.parentIDCards", "type": "feature" },
      { "name": "apps.staffDirectory", "type": "feature" },
      { "name": "apps.wabWeekly", "type": "feature" },
      { "name": "apps.specialEmailArchive", "type": "feature" },
      { "name": "apps.mapResults", "type": "feature" },
      { "name": "apps.timetables", "links": { "MS": "https://www.wab-edu.cn/wab-mobile-connect", "HS": "https://www.wab-edu.cn/wab-mobile-connect" }, "type": "feature" },
      { "name": "apps.toddleFamilyCode", "links": { "ES": "https://www.wab-edu.cn/wab-mobile-connect", "MS": "https://www.wab-edu.cn/wab-mobile-connect" }, "type": "feature" }
    ]
  },
  {
    "name": "apps.toddleESMS",
    "tutorialLink": "https://learn.wab.edu/EdTech/Parents/Toddle",
    "links": { "primary": "https://web.toddleapp.cn/" },
    "type": "app",
    "children": [
      { "name": "apps.classroomLearning", "links": { "ES": "https://web.toddleapp.cn/", "MS": "https://web.toddleapp.cn/", "HS": "https://mytime.wab-edu.cn/" }, "type": "feature" },
      { "name": "apps.assignments", "type": "feature" }
    ]
  },
  {
    "name": "apps.sodexo",
    "tutorialLink": "https://parents.wab-edu.cn/daily-life/food-service",
    "type": "app",
    "children": [
      { "name": "apps.topUp", "type": "feature" },
      { "name": "apps.menu", "type": "feature" },
      { "name": "apps.nutrition", "type": "feature" }
    ]
  },
  {
    "name": "apps.swissSchool",
    "links": {
      "primary": "https://ssbj.wab-edu.cn/en/home/"
    },
    "type": "app"
  }
];
