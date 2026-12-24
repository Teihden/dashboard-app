import { Img as ComponentImg } from "@shared/ui/img";
import { Text as ComponentText } from "@shared/ui/text";
import styled from "styled-components";

export const UserCard = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.5rem 1rem;
  padding: 1.5rem;
  border-radius: ${({ theme }) => theme.default.borderRadius};
  background: ${({ theme }) => (theme.mode === "light" ? theme.palette.gray["100"] : theme.palette.washDark["100"])};
`;

export const Img = styled(ComponentImg)`
  grid-area: 1 / 1 / 3 / 2;
  flex-shrink: 0;
  width: 5.5rem;
  height: 5.5rem;
  background: ${({ theme }) => theme.palette.gray[100]};
`;

export const Name = styled(ComponentText)`
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  font-weight: 500;
`;

export const Timestamp = styled(ComponentText)`
  color: ${({ theme }) => (theme.mode === "light" ? theme.palette.dark["75"] : theme.palette.white["75"])};
`;
