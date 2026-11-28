import { SQLiteDBConnection } from "@capacitor-community/sqlite";
import { SalahByDateObjType, userPreferencesType } from "../../types/types";

import { LuHistory } from "react-icons/lu";
import { getMissedSalahCount, updateUserPrefs } from "../../utils/helpers";

interface MissedSalahCounterProps {
  dbConnection: React.MutableRefObject<SQLiteDBConnection | undefined>;
  setUserPreferences: React.Dispatch<React.SetStateAction<userPreferencesType>>;
  isMultiEditMode: boolean;
  setShowMissedSalahsSheet: React.Dispatch<React.SetStateAction<boolean>>;
  missedSalahList: SalahByDateObjType;
  userPreferences: userPreferencesType;
  showMultiEditIntro: boolean;
}

const MissedSalahCounter = ({
  dbConnection,
  isMultiEditMode,
  setShowMissedSalahsSheet,
  missedSalahList,
  setUserPreferences,
  userPreferences,
  showMultiEditIntro,
}: MissedSalahCounterProps) => {
  return (
    <div
      onClick={async () => {
        if (isMultiEditMode) {
          return;
        }
        setShowMissedSalahsSheet(true);
        if (userPreferences.isMissedSalahToolTipShown === "0") {
          await updateUserPrefs(
            dbConnection,
            "isMissedSalahToolTipShown",
            "1",
            setUserPreferences,
          );
        }
      }}
      style={{ position: "relative", display: "inline-block" }}
    >
      <div
        className={`flex h-[30px] items-center gap-[5px] rounded-full bg-[var(--missed-counter-bg)] pl-[9px] pr-[11px] text-sm font-semibold text-[var(--missed-counter-text)] ${
          userPreferences.isMissedSalahToolTipShown === "0" &&
          !showMultiEditIntro
            ? "outline outline-2 outline-offset-1 outline-[var(--current-salah-color)] animate-ring-pulse"
            : ""
        }`}
      >
        <LuHistory aria-hidden="true" className="text-lg" />
        {/* <p className="text-xs text-white">99</p> */}
        <span>
          {getMissedSalahCount(missedSalahList) < 100
            ? getMissedSalahCount(missedSalahList)
            : "99+"}
        </span>
      </div>
    </div>
  );
};

export default MissedSalahCounter;
