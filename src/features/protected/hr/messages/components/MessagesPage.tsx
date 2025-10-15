"use client";

import React, { useState, useEffect } from "react";
import { ChatList } from "./ChatList";
import { ChatWindow } from "./ChatWindow";
import { Chat } from "../types";
import { Button } from "@/components/ui/button";
import Loading from "@/components/common/Loading";
import { useSearchParams } from "next/navigation";

const MessagesPage: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const searchParams = useSearchParams(); // ✅ just call it — no destructuring
  const userId = searchParams.get("userId"); // returns "2"
  const currentUserId = Number(userId);

  // Detect mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // if (profileLoading) {
  //   return <Loading />;
  // }

  // if (profileError) {
  //   return (
  //     <div className="flex items-center justify-center h-64">
  //       <div className="text-center">
  //         <div className="text-red-600 text-lg mb-2">Error loading profile</div>
  //         <Button
  //           onClick={() => window.location.reload()}
  //           className="bg-red-600 hover:bg-red-700"
  //         >
  //           Reload
  //         </Button>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <>
      {/* Header - hidden on mobile when chat is open */}
      <header className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm mb-4 sm:mb-6">
        <h2 className="font-bold text-xl sm:text-2xl text-[#282F3D]">
          Messages
        </h2>
      </header>

      {/* Main Chat Area */}
      <main className="flex h-[calc(100vh-120px)] sm:h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Chat List Sidebar - hidden on mobile when a chat is selected */}
        <aside
          className={`${
            isMobile && selectedChat ? "hidden" : "block"
          } w-full md:w-80 border-r border-gray-200`}
        >
          <ChatList
            onSelectChat={setSelectedChat}
            selectedChatId={selectedChat?.id}
          />
        </aside>

        {/* Chat Window */}
        <section
          className={`${isMobile && !selectedChat ? "hidden" : "block"} flex-1`}
        >
          {selectedChat ? (
            <ChatWindow
              chat={selectedChat}
              currentUserId={currentUserId}
              onBack={() => setSelectedChat(null)}
            />
          ) : (
            !isMobile && (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Select a chat</h3>
                  <p>Choose a chat from the list to start messaging</p>
                </div>
              </div>
            )
          )}
        </section>
      </main>
    </>
  );
};

export default MessagesPage;
