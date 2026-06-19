
import AboutView from "@/views/AboutView.vue";
import HomeView from "@/views/HomeView.vue";
import ProjectsView from "@/views/ProjectsView.vue";

import ProjectViewDetail from "@/views/ProjectViewDetail.vue";

const routes =
[
    {
        path: "/",
        name: 'home',
        component: HomeView,
    },
     
    {
        path: "/about",
        name: 'about',
        component: AboutView,
    },

    {
        path: "/project",
        name: 'project',
        component: ProjectsView,
    },
    {
        path: "/projects/:id",
        name: "ProjectDetail",
        component: ProjectViewDetail,
        props: true,
    },
]

export default routes