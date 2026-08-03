import { Container as MuiContainer, ContainerProps } from "@mui/material";

export default function Container({
  children,
  maxWidth = "xl",
  ...props
}: ContainerProps) {
  return (
    <MuiContainer
      maxWidth={maxWidth}
      {...props}
      sx={{
        px: {
          xs: 2,
          sm: 3,
          md: 4,
        },
        ...props.sx,
      }}
    >
      {children}
    </MuiContainer>
  );
}