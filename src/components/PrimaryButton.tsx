import { Button } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
  onClick: () => void;
};
export const PrimaryButton = (props: Props) => {
  const { children, onClick } = props;

  return (
    <Button
      bg="#009447"
      color="white"
      _hover={{ opacity: 0.5 }}
      onClick={onClick}
      marginTop="10px"
    >
      {children}
    </Button>
  );
};

// disabledとloadingに?をつける理由=>オプション、つまり必須でないことを表している。
// disabledはボタンを無効化するためのプロパティで、loadingはボタンが読み込み中であることを示すプロパティ。
