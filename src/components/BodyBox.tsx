import { Box } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
};
export const BodyBox = (props: Props) => {
  const { children } = props;

  return (
    <Box
      bgColor="white"
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap="30px"
      paddingTop="30px"
      paddingBottom="30px"
      width="90%"
      margin="0 auto"
    >
      {children}
    </Box>
  );
};
