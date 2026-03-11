// noinspection JSUnusedGlobalSymbols

import PageDefault from "~/components/pages/PageDefault";
import PageLogin from "~/components/pages/PageLogin";
import PageLogout from "~/components/pages/PageLogout";
import PageProducts from "~/components/pages/PageProducts";

export const Pages = {
    PageDefault,
    PageProducts,
    PageLogin,
    PageLogout,
}

export type AvailablePages = keyof typeof Pages;

export default Pages