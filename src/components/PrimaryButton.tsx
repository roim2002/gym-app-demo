import { Button, type ButtonProps } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
  onClick: () => void;
  width?: ButtonProps["width"];
  disabled?: boolean;
};
export const PrimaryButton = (props: Props) => {
  const { children, onClick, width = 200, disabled } = props;

  return (
    <Button
      bg="#009447"
      color="white"
      _hover={{ opacity: 0.5 }}
      onClick={onClick}
      width={width}
      disabled={disabled}
    >
      {children}
    </Button>
  );
};

// width?(オプション)をつけることで、横幅を指定できるようにした
