import { Text } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
};
export const ErrorMessage = (props: Props) => {
  const { children } = props;

  return (
    <Text color="#ff1111" textAlign="center" fontSize="15px" fontWeight="bold">
      {children}
    </Text>
  );
};
