import ReactDOM from "react-dom/client";
import {createTransform} from "redux-persist";
import Loader from "~/components/common/Loader";
import App from "~/components/features/App";
import Wrapper from "~/components/templates/Wrapper";
import {classPrefix} from "~/lib";
import type {UserState} from "~/reducers/user.types";

const rootID = classPrefix("root");
const rootElement = document.getElementById(rootID);
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);

    root.render(<App
        WrapperComponent={Wrapper}
        persist={true}
        persistConfig={{
            whitelist: ["user"],
            transforms: [createTransform<UserState, UserState>(
                // transform state on its way to being serialized and persisted.
                (inboundState, key) => {
                    return key === "user" ? {
                        ...inboundState,
                        state: undefined
                    } : inboundState;
                },
                // transform state being rehydrated
                (outboundState, key) => {
                    return key === "user" ? {
                        ...outboundState,
                        state: undefined
                    } : outboundState;
                },
                // define which reducers this transform gets called for.
                { whitelist: ["user"] }
            )],
        }}
        persistLoading={<Loader loadingText="loading state" position="fixed"/>}
    />);
} else {
    console.error(`Root element with id #${rootID} is missing`);
}
