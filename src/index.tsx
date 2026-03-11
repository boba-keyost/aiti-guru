import ReactDOM from "react-dom/client";
import Loader from "~/components/common/Loader";
import App from "~/components/features/App";
import Wrapper from "~/components/templates/Wrapper";
import {classPrefix} from "~/lib";

const rootID = classPrefix("root");
const rootElement = document.getElementById(rootID);
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);

    root.render(<App
        WrapperComponent={Wrapper}
        persistLoading={<Loader loadingText="loading state" position="fixed"/>}
    />);
} else {
    console.error(`Root element with id #${rootID} is missing`);
}
