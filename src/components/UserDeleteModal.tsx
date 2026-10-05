import {
  Button,
  DialogBackdrop,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogPositioner,
  DialogRoot,
  Stack,
  Text,
} from "@chakra-ui/react";
import { memo } from "react";

type Props = {
  name: string;
  open: boolean;
  onClose: () => void;
  onClick: () => Promise<void>;
};

export const UserDeleteModal = memo((props: Props) => {
  const { name, open, onClose, onClick } = props;
  return (
    <>
      <DialogRoot
        open={open}
        onOpenChange={(e) => !e.open && onClose()}
        motionPreset={"slide-in-bottom"}
      >
        <DialogBackdrop />
        <DialogPositioner>
          <DialogContent pb={6}>
            <DialogHeader>本当に削除しますか？</DialogHeader>
            <DialogCloseTrigger asChild>
              <Button
                p={0}
                backgroundColor="transparent"
                color="white"
                _hover={{ cursor: "pointer" }}
              >
                X
              </Button>
            </DialogCloseTrigger>
            <DialogBody mx={4}>
              <Stack gap={4}>
                <Text>{name}を削除します。よろしいですか？</Text>
                <Text color="red.500">削除したユーザーは復元できません。</Text>
                <Button onClick={onClick}>OK</Button>
                <Button onClick={onClose}>キャンセル</Button>
              </Stack>
            </DialogBody>
          </DialogContent>
        </DialogPositioner>
      </DialogRoot>
    </>
  );
});
