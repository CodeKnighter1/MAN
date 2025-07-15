import BackButton from "@/components/BackButton"
import ProfileAside from "@/components/Profile/ProfileAside"
import ProfileContent from "@/components/Profile/ProfileContent"
import { styles } from "@/styles/style"

export default function Profile() {

      return (
            <div className={`${styles.container}`}>
                  <BackButton className="mt-[12px]" />

                  <div className="w-full grid grid-cols-[1fr_2fr] gap-x-10">
                        <div className="block">
                              <ProfileAside />
                        </div>
                        <div>
                              <ProfileContent />
                        </div>
                  </div>
            </div>
      )
}
