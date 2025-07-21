import UserInfo from "./UserInfo";
import Favourites from "./Favourites";
import About from "./About";

export default function ProfileContent({ section }: { section?: string }) {
  return (
    <div className="p-7 rounded-xl bg-background text-primary border border-border w-full">
      {!section && <UserInfo />}
      {section === "favourites" && <Favourites />}
      {section === "about" && <About />}
    </div>
  );
}