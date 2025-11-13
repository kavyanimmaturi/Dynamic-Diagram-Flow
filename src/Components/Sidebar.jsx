import { useContext, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { DiagramContext } from "../Context/DiagramContext";


export default function Sidebar(){
    const {addNode,addEdge,updateNode} = useContext(DiagramContext);
    const [nodeLabel,setNodeLabel] = useState("");
    const [edgeSource,setEdgeSource] = useState("");
    const [edgeTarget,setEdgeTarget] = useState("");
    const [editNodeId,setEditNodeId] = useState("");
    const [editLabel,setEditLabel] = useState("");


    const handleAddNode = () => {
       if (!nodeLabel)return;
       addNode({id:uuidv4(),data:{label:nodeLabel},position:
       {x: 200,y:200}});
        setNodeLabel("");
    };

    const handleAddEdge = () => {
        if (!edgeSource || !edgeTarget) return;
        addEdge({id: uuidv4(),source:edgeSource,target:edgeTarget});
        setEdgeSource("");
        setEdgeTarget("");
    };

    const handleEditNode = () => {
        if (!editNodeId || !editLabel) return;
        updateNode(editNodeId, {label: editLabel});
        setEditNodeId("");
        setEditLabel("");
    };
    

    return(
        <div className="sidebar">
          <h3>Add Node</h3>
          <input
           type="text"
           placeholder="Enter Node Name"
           value={nodeLabel}
           onChange={(e) => setNodeLabel(e.target.value)}
          />
          <button onClick={handleAddNode}>Add Node</button>
          <h3>Add Edge</h3>
          <input
           type="text"
           placeholder="Enter Target ID"
           value={edgeSource}
           onChange={(e) => setEdgeSource(e.target.value)}
          />
          <button onClick={handleAddEdge}>Add Edge</button>
           <h3>Edit Node</h3>
           <input placeholder="Enter Node ID" value={editNodeId} onChange={e => setEditNodeId(e.target.value)}/>
           <input placeholder="Enter New Node" value={editLabel} onChange={e => setEditLabel(e.target.value)}/>
           <button onClick={handleEditNode}>Update Node </button>
        </div>
    );
}
