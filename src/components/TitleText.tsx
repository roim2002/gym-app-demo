import { Text } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
};
export const TitleText = (props: Props) => {
  const { children } = props;

  return (
    <Text color="#009447" fontWeight="bold" fontSize="25px" marginBottom="10px">
      {children}
    </Text>
  );
};
