import { Router } from "express";
import { UserRoutes } from "../modules/user/user.route";
import { OfficeRoutes } from "../modules/Office/office.route";
import { ContactRoutes } from "../modules/Contact/contact.route";
import { GalleryImageRoutes } from "../modules/Gallery/Gallery.route";
import { FAQRoutes } from "../modules/faq/faq.route";
import { BlogRoutes } from "../modules/Blogs/blog.route";
import { UploadRoutes } from "./upload.route";
import { SongRoutes } from "../modules/Songs/song.route";
import { ShorolipiRoutes } from "../modules/Shorolipi/shorolipi.route";

const router=Router();
const moduleRoutes=[
    {
        path:'/users',
        route:UserRoutes,
    },
    {
        path:'/offices',
        route:OfficeRoutes
    },
    {
        path:'/contacts',
        route:ContactRoutes
    },
    {
        path:'/gallery-images',
        route:GalleryImageRoutes
    },
    {
        path:'/faqs',
        route:FAQRoutes
    },
    {
        path:'/blogs',
        route:BlogRoutes
    },
    {
        path:"/upload", 
        route:UploadRoutes
    },
    {
        path:"/song",
        route:SongRoutes
    },
    {
        path:"/shorolipi",
        route:ShorolipiRoutes
    }
]

moduleRoutes.forEach(route=>router.use(route.path,route.route))

export default router;