import { useMemo } from "react";
import Card from "@shared/components/Dashboard/Card";
import { MessageCircle } from "lucide-react";
import { useMessages } from "../../store/StudentDashboard";
import { motion } from "framer-motion";

const Message = ({ messageItem, onMarkAsRead }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="msg-card-item flex flex-col px-2 py-4 text-blue-600 dark:text-blue-400 rounded-xl group hover:bg-blue-50 dark:hover:bg-blue-700/10 gap-4"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="dark:text-white text-sm font-bold text-slate-800">
            {messageItem.sender === "Administration" ||
            messageItem.sender === "Department"
              ? messageItem.sender
              : messageItem.senderName}
          </p>
          <p className="flex gap-2 text-[10px] font-medium">
            <span>{messageItem.createdAt}</span>
            <span>{messageItem?.course ?? null}</span>
          </p>
        </div>
        <div className="flex flex-col gap-1 text-xs transition-all px-3 py-4 rounded-lg group-hover:bg-blue-200/70 dark:bg-blue-800/20 bg-blue-300/60 dark:group-hover:bg-blue-900/20">
          <p className="font-semibold dark:text-white text-slate-800 text-sm">
            {messageItem.subject}
          </p>
          <p>{messageItem.body}</p>
        </div>
      </div>
      <div className="flex gap-3 text-sm font-medium text-blue-600 dark:text-blue-400">
        <motion.button
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          type="button"
          className="cursor-pointer hover:underline hover:text-blue-700"
        >
          Open
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          type="button"
          onClick={() => onMarkAsRead(messageItem.id)}
          className="cursor-pointer hover:underline hover:text-blue-700"
        >
          Mark as read
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          type="button"
          className="cursor-pointer hover:underline hover:text-blue-700"
        >
          Reply
        </motion.button>
      </div>
    </motion.div>
  );
};

const YourMessages = () => {
  const messages = useMessages((state) => state.messages);
  const markAsRead = useMessages((state) => state.markAsRead);
  const markAllAsRead = useMessages((state) => state.markAllAsRead);

  const filteredMessages = useMemo(() => {
    return messages.filter((m) => m.id <= 3);
  }, [messages]);
  console.log(messages);

  return (
    <Card
      title="Messages"
      subtitle="Only messages addressed to you"
      icon={MessageCircle}
      iconColor="blue"
      footer={
        <div className="flex justify-end text-sm text-blue-600 dark:text-blue-400">
          <motion.button
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            type="button"
            className="cursor-pointer hover:underline hover:text-blue-700"
            onClick={markAllAsRead}
          >
            Mark All as read
          </motion.button>
        </div>
      }
    >
      {filteredMessages.map((message, index) => (
        <div key={message.id}>
          <Message messageItem={message} onMarkAsRead={markAsRead} />
          {index !== filteredMessages.length - 1 && (
            <hr className="text-blue-200 dark:text-slate-700 m-2" />
          )}
        </div>
      ))}
    </Card>
  );
};

export default YourMessages;
