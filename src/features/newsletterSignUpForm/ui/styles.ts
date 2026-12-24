import { Btn } from "@shared/ui/btn";
import { Form as FormikForm } from "formik";
import styled from "styled-components";

export const Form = styled(FormikForm)`
  position: relative;
  display: block;

  ${Btn.Btn} {
    position: absolute;
    inset: 0 0 0 auto;
  }
`;

export const ErrorMessage = styled.div`
  position: absolute;
  font-size: 1.5rem;
  font-weight: 400;
  line-height: 1.16;
  color: ${({ theme }) => theme.palette.secondary["100"]};

  &:not(:empty) {
    margin-block: 0.75rem 0;
  }
`;
