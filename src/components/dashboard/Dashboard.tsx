import React, { useState, useEffect, useMemo } from 'react';
import GridLayout, { getCompactor } from 'react-grid-layout';
import type { Layout, LayoutItem } from 'react-grid-layout';
import { useDashboardStore } from '../../store/useDashboardStore';
import NewsWidget from '../widgets/NewsWidget';
import TodoWidget from '../widgets/TodoWidget';
import { useContainerWidth } from '../../hooks/useContainerWidth';

import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const Dashboard: React.FC = () => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [dontAskAgain, setDontAskAgain] = useState(false);
  
  const { 
    widgets, 
    updateLayout, 
    removeWidget, 
    showDeleteConfirmation, 
    setShowDeleteConfirmation 
  } = useDashboardStore();
  
  const { containerRef, width } = useContainerWidth<HTMLDivElement>();


  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const onLayoutChange = (currentLayout: Layout) => {
    if (!isEditMode) return;
    updateLayout(currentLayout);
  };

  const initiateDelete = (id: string) => {
    if (showDeleteConfirmation) {
      setDeleteTarget(id);
    } else {
      removeWidget(id);
    }
  };

  const handleDragStop = (_layout: Layout, _oldItem: LayoutItem | null, newItem: LayoutItem | null, _placeholder: LayoutItem | null, e: Event) => {
    if (!isEditMode || !containerRef.current || !newItem) return;

    const event = e as MouseEvent;
    const rect = containerRef.current.getBoundingClientRect();
    const isOutside = 
      event.clientX < rect.left || 
      event.clientX > rect.right || 
      event.clientY < rect.top || 
      event.clientY > rect.bottom;

    if (isOutside) {
      initiateDelete(newItem.i);
    }
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      removeWidget(deleteTarget);
      if (dontAskAgain) {
        setShowDeleteConfirmation(false);
      }
      setDeleteTarget(null);
    }
  };

  const renderWidget = (widget: any) => {
    switch (widget.type) {
      case 'News':
        return <NewsWidget />;
      case 'Todo':
        return <TodoWidget />;
      default:
        return (
          <div className="h-full w-full flex items-center justify-center bg-bg-surface p-4 text-center">
            <span className="text-sm font-semibold text-text-main opacity-50">{widget.type} - {widget.id}</span>
          </div>
        );
    }
  };

  const currentLayout = useMemo(() => {
    return widgets.map((w) => ({
      ...w.layout,
      static: !isEditMode
    }));
  }, [widgets, isEditMode]);

  // In RGL 2.x, compaction is controlled via a compactor object.
  // getCompactor(null) returns a compactor that does no compaction.
  const noCompactor = useMemo(() => getCompactor(null), []);

  return (
    <div className="min-h-screen bg-bg-main relative flex flex-col">
      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-bg-surface p-6 rounded-lg shadow-xl border border-border-main max-w-sm w-full mx-4">
            <h3 className="text-lg font-bold text-text-main mb-2">Delete Widget?</h3>
            <p className="text-text-main opacity-70 text-sm mb-4">
              Are you sure you want to remove this widget from your dashboard?
            </p>
            <div className="flex items-center gap-2 mb-6">
              <input 
                type="checkbox" 
                id="dontAsk" 
                checked={dontAskAgain}
                onChange={(e) => setDontAskAgain(e.target.checked)}
                className="w-4 h-4 rounded border-border-main text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="dontAsk" className="text-xs text-text-main cursor-pointer select-none">
                Don't ask me again this session
              </label>
            </div>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-text-main bg-bg-main border border-border-main rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 py-4 flex items-center justify-between flex-shrink-0">
        <h1 className="text-2xl font-bold text-text-main">Dashboard</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="px-4 py-2 rounded-md font-medium transition-colors bg-bg-surface text-text-main border border-border-main hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {isDarkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
          </button>
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              isEditMode ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200'
            }`}
          >
            {isEditMode ? 'Save Layout' : 'Edit Dashboard'}
          </button>
        </div>
      </div>

      <div 
        ref={containerRef}
        className={`relative border-t border-border-main flex-1 bg-bg-surface min-h-[calc(100vh-80px)] ${isEditMode ? 'grid-background' : ''}`}
      >
        {width > 0 && (
          <GridLayout
            className="layout"
            layout={currentLayout}
            width={width}
            compactor={noCompactor}
            gridConfig={{
              cols: 16,
              rowHeight: 60,
              margin: [10, 10],
              containerPadding: [10, 10]
            }}
            dragConfig={{
              enabled: isEditMode
            }}
            resizeConfig={{
              enabled: isEditMode
            }}
            onLayoutChange={onLayoutChange}
            onDragStop={handleDragStop}
          >
            {widgets.map((widget) => (
              <div key={widget.id} className="relative bg-bg-surface border border-border-main shadow-sm rounded-md overflow-hidden group">
                {isEditMode && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      initiateDelete(widget.id);
                    }}
                    className="absolute top-2 right-2 z-10 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-md"
                    title="Delete widget"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                {renderWidget(widget)}
              </div>
            ))}
          </GridLayout>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
