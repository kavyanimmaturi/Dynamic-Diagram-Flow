import { useContext } from 'react';
import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import "reactflow/dist/style.css";
import { DiagramContext } from '../Context/DiagramContext';

const DiagramFlow = () => {
    const {nodes,edges,removeNode,removeEdge,onNodeDragStop} = useContext(DiagramContext);

    const handleNodeDoubleClick = (event,node) => {
      if (window.confirm(`Delete node "${node.data.label}"?`)){
         removeNode(node.id);
      
      }
      };
      const handleEdgeDoubleClick = (event,edge) => {
           if (window.confirm(`Delete this edge?`)){
              removeEdge(edge.id);
           }
      }
    
  return (
    <div className='diagram-flow'>
        <ReactFlow 
           nodes={nodes} 
           edges={edges} 
           fitView
           onNodeDragStart={onNodeDragStop}
           onNodeDoubleClick={handleNodeDoubleClick}
           onEdgeDoubleClick={handleEdgeDoubleClick}
           >
            <MiniMap/>
            <Controls/>
            <Background/>       
        </ReactFlow>
  
    </div>
  )
}

export default DiagramFlow
