import { Box, Flex } from "@chakra-ui/react";
import { Provider } from "@/components/ui/provider";
import "./App.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Chat from "./components/Chat";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppContextProvider } from "./context/appContext";
import Conversations from "./components/Conversations"; // Assuming we will create this

function App() {
  return (
    <Provider>
      <AppContextProvider>
        <Box bg="gray.100">
          <Router>
            <Header />
            <Flex h="calc(100vh - 100px)">
              <Conversations />
              <Routes>
                <Route path="/chat/:chatId" element={<Chat />} />
                <Route path="/" element={<Welcome />} />
              </Routes>
            </Flex>
            <Footer />
          </Router>
        </Box>
      </AppContextProvider>
    </Provider>
  );
}

const Welcome = () => (
  <Box w="100%" h="100%" display="flex" justifyContent="center" alignItems="center">
    Select a chat to start messaging
  </Box>
);

export default App;
