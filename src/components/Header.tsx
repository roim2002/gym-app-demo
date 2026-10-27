import { Box } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
};
export const Header = (props: Props) => {
  const { children } = props;

  return (
    <Box minH="10vh" pt="30px" boxSizing="border-box">
      {children}
    </Box>
  );
};

// width?(オプション)をつけることで、横幅を指定できるようにした
