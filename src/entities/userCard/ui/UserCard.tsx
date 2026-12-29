import { Img } from "@shared/ui/img";
import { Text } from "@shared/ui/text";
import { isEmpty, isPlainObject } from "remeda";
import type { TUserCard } from "../config";
import { formatDate } from "../lib";
import * as S from "./styles";

/**
 * Displays compact user information with optional avatar and timestamp.
 *
 * @param props - Component props.
 * @param props.className - Optional CSS class for the root element.
 * @param props.imgProps - Image props for the user avatar.
 * @param props.name - User display name.
 * @param props.timestamp - Timestamp in milliseconds used to render the date.
 * @param props.language - Language used to format the date.
 * @param props.rest - Additional props passed to the root element.
 * @returns User card component.
 */
export const UserCard: TUserCard = (props) => {
  const { className, imgProps = {}, name = "", timestamp = null, language = "en", ...rest } = props;

  return (
    <div
      css={S.getUserCardStyles}
      className={className}
      {...rest}
    >
      {isPlainObject(imgProps) && !isEmpty(imgProps) && (
        <Img
          css={S.getImgStyles}
          {...imgProps}
        />
      )}
      {name && (
        <Text
          css={S.nameStyles}
          variant={"md"}
          marginBlock={"0"}
          as={"span"}
        >
          {name}
        </Text>
      )}
      {typeof timestamp === "number" && (
        <Text
          css={S.getTimestampStyles}
          variant={"md"}
          marginBlock={"0"}
          as={"span"}
        >
          {formatDate(timestamp, language)}
        </Text>
      )}
    </div>
  );
};
