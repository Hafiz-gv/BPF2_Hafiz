import { createRoot } from "react-dom/client";
import "./tailwind.css"
import FrameworkList from "./frammeworkList";
import FrameworkListSearchFilter from "./frammeworkListSearchFilter";


createRoot(document.getElementById("root"))
    .render(
        <div>
            <FrameworkList/>
            <FrameworkListSearchFilter/>
            <resposive/>
        </div>
    )
