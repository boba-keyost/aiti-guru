import {createContext} from "react";
import type {AppContextProps} from "~/context/AppContext.props";

export const AppContext = createContext<AppContextProps>({});
