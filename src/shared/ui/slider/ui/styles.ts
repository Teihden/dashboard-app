import { Btn as ComponentBtn } from "@shared/ui/btn";
import styled from "styled-components";

export const Container = styled.div`
  display: block;
`;

export const Slide = styled.div`
  display: block;
`;

export const SlideWrapper = styled.div`
  width: 100%;
  height: 100%;
  opacity: 1;
  transition: ${({ theme }) => theme.default.transitionDuration} ease;
`;

export const Navigation = styled.ul`
  pointer-events: none;
  position: absolute;
  z-index: 1;
  inset: 50% 1.5rem auto;
  transform: translateY(-50%);
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const NavigationItem = styled.li`
  pointer-events: auto;
  width: fit-content;
  height: fit-content;
  margin: 0;
  padding: 0;
`;

export const NavigationBtn = styled(ComponentBtn)`
  display: flex;
`;

export const Pagination = styled.div`
  && {
    position: absolute;
    z-index: 1;
    inset: auto 1.5rem 2.5rem;
    transform: none;
    display: flex;
    flex-direction: row;
    gap: 0.75rem;
    align-items: center;
    justify-content: center;
    width: fit-content;
    margin: 0 auto;
    padding: 0;
  }

  &:empty {
    display: none;
  }
`;

export const Slider = styled.div`
  position: relative;
  max-width: 100%;

  ${Container} {
    max-width: 100%;
  }

  ${Slide} {
    max-width: 100%;
    height: 100%;
    border-radius: ${({ theme }) => theme.default.borderRadius};
    background: ${({ theme }) => (theme.mode === "light" ? theme.palette.gray["75"] : theme.palette.washDark["100"])};

    &:has(.swiper-lazy-preloader) {
      ${SlideWrapper} {
        pointer-events: none;
        opacity: 0;
      }
    }
  }
`;
