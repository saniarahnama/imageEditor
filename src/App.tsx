import { Provider } from "react-redux";

import UploadMultyPhotos from "./components/UploadBox";
import UploadSinglePhoto from "./components/UploadField";

import { store } from "./app/store";


function App() {
  return (
    <Provider store={store}>
      <div className="main">
        <UploadSinglePhoto />
        <UploadMultyPhotos />
      </div>
    </Provider>
  );
}

export default App;
