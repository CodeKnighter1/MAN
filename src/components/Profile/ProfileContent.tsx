import { styles } from "@/styles/style";
import UserInfo from "./UserInfo";
import { useParams } from "react-router-dom";
import Favourites from "./Favourites";
import About from "./About";

export default function ProfileContent() {
      const { params } = useParams<string>()
      return (
            <div className={`p-7 rounded-3xl bg-background border border-[rgba(230,230,230)] w-full`}>
                  {!params && <UserInfo />}
                  {params == "favourites" && <Favourites />}
                  {params == 'about' && <About />}
            </div>
      )
}