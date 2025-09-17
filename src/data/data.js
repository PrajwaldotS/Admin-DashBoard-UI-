import {
   UilEstate,
   UilClipboardAlt,
   UilUsersAlt,
   UilPackage,
   UilChart,
   UilUsdSquare,
   UilMoneyWithdrawal
} from "@iconscout/react-unicons";
import img1 from '../imgs/img1.png'
import img2 from '../imgs/img2.png'
import img3 from '../imgs/img3.png'

export const SidebarData = [
    {
        icon : UilEstate,
        Heading : "Dashboard",
    },
    {
        icon : UilClipboardAlt,
        Heading : "Orders",
    },
    {
        icon : UilUsersAlt,
        Heading : "Customers",
    },
    {
        icon : UilPackage,
        Heading : "Products",
    },
    {
        icon : UilChart,
        Heading : "Analytics",
    },
]
export const CardsData = [
  {
    title: "Sales",
    color: {
      backGround: "linear-gradient(180deg, #bb67ff 0%, #c484f3 100%)",
      boxShadow: "0px 10px 20px 0px #e0c6f5",
    },
    barValue: 70,
    value: "25,970",
    png: UilUsdSquare,
    series: [
      {
        name: "Sales",
        data: [23, 14, 56, 24, 12, 78, 45],
      },
    ],
  },
  {
    title: "Expenses",
    color: {
      backGround:
        "linear-gradient(180deg, rgb(248, 212, 154) -146.42%, rgb(255, 202, 113) -46.42%)",
      boxShadow: "0px 10px 20px 0px #F9D59B",
    },
    barValue: 60,
    value: "4,270",
    png: UilClipboardAlt,
    series: [
      {
        name: "Expenses",
        data: [10, 25, 15, 30, 12, 15, 20],
      },
    ],
  },
  {
    title: "Revenue",
    color: {
      backGround:
        "linear-gradient(180deg, rgb(248, 212, 154) -146.42%, rgb(255, 202, 113) -46.42%)",
      boxShadow: "0px 10px 20px 0px #FDC0C7",
    },
    barValue: 80,
    value: "14,270",
    png: UilMoneyWithdrawal,
    series: [
      {
        name: "Revenue",
        data: [10, 50, 17, 40, 22, 55, 21],
      },
    ],
  },
];
export const UpdatesData = [
  {
    img : img1,
    Name : "ramesh thomas",
    noti:"has order 25 apple watchs",
    time : "25 mins ago"
  },
   {
    img : img2,
    Name : " thomas shellby ",
    noti:"has order 25 apple Phone",
    time : "1 mins ago"
  },
   {
    img : img1,
    Name : "Dogeshwar",
    noti:"26 dog bones from ___ company",
    time : "1 seconds ago"
  },
]


