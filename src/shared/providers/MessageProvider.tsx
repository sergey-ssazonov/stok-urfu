import { message } from "antd";
import { MessageInstance } from "antd/es/message/interface";
import { createContext, useContext, ReactNode } from "react";

const MessageContext = createContext<MessageInstance | null>(null);

const MessageProvider = ({ children }: { children: ReactNode }) => {
  const [messageApi, contextHolder] = message.useMessage();

  return (
    <MessageContext.Provider value={messageApi}>
      {contextHolder}
      {children}
    </MessageContext.Provider>
  );
};

const useMessageApi = (): MessageInstance | null => {
  return useContext(MessageContext);
};

export { MessageProvider, useMessageApi };
