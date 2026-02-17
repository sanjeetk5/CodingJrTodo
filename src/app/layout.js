import ReduxProvider from "./redux/provider";

export const metadata = {
  title : "Todo App",
  description : "Todo management"
};


export default function RootLayout({children}){
  return(
          <html lang="en" suppressHydrationWarning >
            <body suppressHydrationWarning >
              <ReduxProvider>{children}</ReduxProvider>
            </body>
          </html>
  )
}