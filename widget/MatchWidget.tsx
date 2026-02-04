import React from "react";
import {
  FlexWidget,
  ImageWidget,
  TextWidget,
} from "react-native-android-widget";

// Team data with logos
const team1 = {
  abbrev: "BBL",
  fullName: "BBL ESPORTS",
  logo: "https://owcdn.net/img/65b8ccef5e273.png" as const,
};
const team2 = {
  abbrev: "FNC",
  fullName: "FNATIC",
  logo: "https://owcdn.net/img/62a40cc2b5e29.png" as const,
};

interface MatchWidgetProps {
  width?: number;
}

type WidgetSize = "2x1" | "3x1" | "4x1" | "5x1";

function getWidgetSize(width?: number): WidgetSize {
  if (!width || width < 200) return "2x1";
  if (width < 280) return "3x1";
  if (width < 360) return "4x1";
  return "5x1";
}

export default function MatchWidget({ width }: MatchWidgetProps) {
  const size = getWidgetSize(width);

  // Size-specific styles
  const padding = 16;
  const borderRadius = 65;

  // 2x1, 3x1: no team names | 4x1, 5x1: show team names
  const showTeamNames = size === "4x1" || size === "5x1";
  // 4x1: short name | 5x1: full name
  const teamNameStyle = size === "5x1" ? "full" : "abbrev";
  // 2x1: vs only | 3x1, 4x1, 5x1: full date
  const showFullDate = size !== "2x1";

  return (
    <FlexWidget
      style={{
        height: "wrap_content",
        width: "match_parent",
        backgroundColor: "#fff",
        borderRadius: borderRadius,
        paddingHorizontal: padding + 4,
        paddingVertical: padding,
        flexDirection: "row",
        justifyContent: "space-between",
        flexGap: 8,
        alignItems: "center",
      }}
    >
        {/* Team 1 */}
        <FlexWidget
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            flex: 1,
            flexGap: 8,
          }}
        >
          <ImageWidget image={team1.logo} imageWidth={36} imageHeight={36} />
          {showTeamNames && (
            <TextWidget
              text={teamNameStyle === "full" ? team1.fullName : team1.abbrev}
              style={{
                fontSize: 16,
                fontFamily: "CalSans-Regular",
                color: "#000000",
              }}
            />
          )}
        </FlexWidget>

        {/* Match Date & Time */}
        <FlexWidget
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {showFullDate && (
            <TextWidget
              text="Jan 23"
              style={{
                fontSize: 12,
                fontFamily: "CalSans-Regular",
                color: "#606770",
              }}
            />
          )}
          <TextWidget
            text={showFullDate ? "19:00" : "vs"}
            style={{
              fontSize: showFullDate ? 16 : 12,
              fontFamily: "CalSans-Regular",
              color: "#606770",
            }}
          />
        </FlexWidget>

        {/* Team 2 */}
        <FlexWidget
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end",
            flex: 1,
            flexGap: 8,
          }}
        >
          {showTeamNames && (
            <TextWidget
              text={teamNameStyle === "full" ? team2.fullName : team2.abbrev}
              style={{
                fontSize: 16,
                fontFamily: "CalSans-Regular",
                color: "#000000",
              }}
            />
          )}
          <ImageWidget image={team2.logo} imageWidth={36} imageHeight={36} />
        </FlexWidget>
      </FlexWidget>
  );
}
