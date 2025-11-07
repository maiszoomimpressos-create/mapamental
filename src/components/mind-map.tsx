"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

type Node = {
  id: string;
  content: string;
  x: number;
  y: number;
};

type Connection = {
  id: string;
  from: string;
  to: string;
};

const MindMap = () => {
  const [nodes, setNodes] = useState<Node[]>([
    { id: '1', content: 'Ideia Central', x: 400, y: 300 }
  ]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const addNode = () => {
    if (!selectedNode) return;
    
    const newNode = {
      id: Date.now().toString(),
      content: 'Novo Nó',
      x: nodes.find(n => n.id === selectedNode)!.x + 200,
      y: nodes.find(n => n.id === selectedNode)!.y
    };

    const newConnection = {
      id: `${selectedNode}-${newNode.id}`,
      from: selectedNode,
      to: newNode.id
    };

    setNodes([...nodes, newNode]);
    setConnections([...connections, newConnection]);
  };

  const handleDrag = (id: string, e: React.MouseEvent) => {
    const node = nodes.find(n => n.id === id);
    if (!node) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const startNodeX = node.x;
    const startNodeY = node.y;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      setNodes(nodes.map(n => 
        n.id === id ? { ...n, x: startNodeX + dx, y: startNodeY + dy } : n
      ));
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  return (
    <div className="relative w-full h-screen bg-gray-50 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full">
        {connections.map(conn => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          if (!fromNode || !toNode) return null;
          
          return (
            <line
              key={conn.id}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke="#94a3b8"
              strokeWidth="2"
            />
          );
        })}
      </svg>

      {nodes.map(node => (
        <div
          key={node.id}
          className={`absolute w-48 h-12 bg-white rounded-lg shadow-md border-2 flex items-center justify-center cursor-move ${
            selectedNode === node.id ? 'border-blue-500' : 'border-gray-300'
          }`}
          style={{ left: node.x - 96, top: node.y - 24 }}
          onMouseDown={(e) => {
            handleDrag(node.id, e);
            setSelectedNode(node.id);
          }}
        >
          <input
            type="text"
            value={node.content}
            onChange={(e) => setNodes(nodes.map(n => 
              n.id === node.id ? { ...n, content: e.target.value } : n
            ))}
            className="w-full text-center bg-transparent outline-none"
          />
        </div>
      ))}

      <div className="absolute bottom-4 right-4">
        <Button onClick={addNode} disabled={!selectedNode}>
          <Plus className="mr-2 h-4 w-4" /> Adicionar Nó
        </Button>
      </div>
    </div>
  );
};

export default MindMap;