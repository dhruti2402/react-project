import React from 'react'
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext();


// parent component

const Tabs = ({ children }) => {

    const [activeTab, setActiveTab] = useState("Profile")

    return (

        <TabsContext.Provider value={{ activeTab, setActiveTab }}>
            {children}
        </TabsContext.Provider>

    )
}

// tabList component

function TabList({ children }) {

    return (
        <div className="flex gap-4 border-b mb-4">
            {children}
        </div>
    );

}


// tab component
function Tab({ value, children }) {

    const { activeTab, setActiveTab } = useContext(TabsContext);

    return (
        <button
            onClick={() => setActiveTab(value)}
            className={`px-4 py-2 ${activeTab === value
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
                }`}
        >
            {children}
        </button>
    );
}

// tab panel component
function TabPanel({ value, children }) {

    const { activeTab } = useContext(TabsContext);

    if (activeTab !== value) return null;

    return <div>{children}</div>;
}

// child component
Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;


export default Tabs