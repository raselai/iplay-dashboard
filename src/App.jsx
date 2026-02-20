import Sidebar from './components/Sidebar'
import TopTabs from './components/TopTabs'
import SubTabs from './components/SubTabs'
import CreateContent from './components/CreateContent'
import PreviewPanel from './components/PreviewPanel'
import ThumbnailStrip from './components/ThumbnailStrip'
import CreationHistory from './components/CreationHistory'
import RightPanel from './components/RightPanel'

export default function App() {
  return (
    <div className="flex flex-col h-screen w-screen bg-dark-bg overflow-hidden font-sans">
      {/* Top Header — Full Width */}
      <TopTabs />

      {/* Body — Sidebar + Content */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          {/* Secondary Tab Bar */}
          <SubTabs />

          {/* Content Grid */}
          <div className="flex flex-1 min-h-0 overflow-hidden">
            {/* Left Column - Create Content */}
            <div className="w-[380px] shrink-0 flex flex-col overflow-y-auto p-4 gap-4">
              <CreateContent />
              <CreationHistory />
            </div>

            {/* Center Column - Preview */}
            <div className="flex-1 flex flex-col p-4 min-w-0">
              <div className="flex-1 flex flex-col gap-2 right-panel-border rounded-2xl p-2 min-h-0 max-h-[85%]">
                <PreviewPanel />
                <ThumbnailStrip />
              </div>
            </div>

            {/* Right Column - Actions */}
            <div className="w-[320px] shrink-0 overflow-y-auto p-4">
              <RightPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
