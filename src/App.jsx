import Sidebar from './components/Sidebar'
import TopTabs from './components/TopTabs'
import CreateContent from './components/CreateContent'
import PreviewPanel from './components/PreviewPanel'
import ThumbnailStrip from './components/ThumbnailStrip'
import CreationHistory from './components/CreationHistory'
import RightPanel from './components/RightPanel'

export default function App() {
  return (
    <div className="flex h-screen w-screen bg-dark-bg overflow-hidden font-sans">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Top Tabs */}
        <TopTabs />

        {/* Content Grid: Left (Create) + Center (Preview) */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Column - Create Content */}
          <div className="w-[380px] shrink-0 flex flex-col overflow-y-auto p-4 gap-4">
            <CreateContent />
            <CreationHistory />
          </div>

          {/* Center Column - Preview */}
          <div className="flex-1 flex flex-col overflow-y-auto p-4 gap-4 min-w-0">
            <PreviewPanel />
            <ThumbnailStrip />
          </div>

          {/* Right Column - Actions */}
          <div className="w-[320px] shrink-0 overflow-y-auto p-4">
            <RightPanel />
          </div>
        </div>
      </div>
    </div>
  )
}
