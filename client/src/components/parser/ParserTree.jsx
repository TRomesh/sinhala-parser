import React, { useEffect, useRef } from 'react';
import go from 'gojs';

const goObj = go.GraphObject.make;

const listItems = (obj) => {
  let key = 0;
  let tags = (function recurse(obj, parent = undefined) {
    return Object(obj) !== obj
      ? { key: ++key, fill: '#90caf9', stroke: '#4d90fe', text: obj, parent }
      : Array.isArray(obj)
      ? Object.keys(obj).reduce((acc, text) => acc.concat(recurse(obj[text], parent)), [])
      : Object.keys(obj).reduce(
          (acc, text) => acc.concat({ key: ++key, fill: '#f5f5f5', stroke: '#4d90fe', text, parent }, recurse(obj[text], key)),
          []
        );
  })(obj);

  tags = fillColours(tags);
  return tags;
};

const fillColours = (tags) => {
  const colorMap = {
    NMP: '#e3f2fd',
    'KPD,': '#fce4ec',
    KPD: '#fce4ec',
    NMV: '#fff3e0',
    KRW: '#ede7f6',
    NIP: '#f1f8e9',
    KRU: '#fffde7',
    UPS: '#e0f2f1',
    MK: '#efebe9',
    SAM: '#eceff1',
  };

  return tags.map((tag) => {
    if (tag.fill === '#90caf9') {
      const parent = tags.find((t) => t.key === tag.parent);
      if (parent && colorMap[parent.text]) {
        return { ...tag, fill: colorMap[parent.text], stroke: colorMap[parent.text] };
      }
    }
    return tag;
  });
};

const ParserTree = ({ taggedData }) => {
  const diagramRef = useRef(null);

  useEffect(() => {
    if (!diagramRef.current) return;

    function FlatTreeLayout() {
      go.TreeLayout.call(this);
    }
    go.Diagram.inherit(FlatTreeLayout, go.TreeLayout);

    FlatTreeLayout.prototype.commitLayout = function () {
      go.TreeLayout.prototype.commitLayout.call(this);
      let y = -Infinity;
      this.network.vertexes.each((v) => {
        y = Math.max(y, v.node.position.y);
      });
      this.network.vertexes.each((v) => {
        const node = v.node;
        if (node.isTreeLeaf) {
          node.position = new go.Point(node.position.x, y);
        }
      });
    };

    const diagram = goObj(go.Diagram, diagramRef.current, {
      allowCopy: false,
      allowDelete: false,
      allowMove: false,
      contentAlignment: go.Spot.Top,
      initialAutoScale: go.Diagram.Uniform,
      layout: goObj(FlatTreeLayout, { angle: 90, compaction: go.TreeLayout.CompactionNone }),
      'undoManager.isEnabled': true,
    });

    diagram.nodeTemplate = goObj(
      go.Node,
      'Vertical',
      { selectionObjectName: 'BODY' },
      goObj(
        go.Panel,
        'Auto',
        { name: 'BODY' },
        goObj(go.Shape, 'RoundedRectangle', new go.Binding('fill'), new go.Binding('stroke')),
        goObj(go.TextBlock, { font: 'bold 14pt Arial, sans-serif', margin: new go.Margin(4, 2, 2, 2) }, new go.Binding('text'))
      ),
      goObj(go.Panel, { height: 15 }, goObj('TreeExpanderButton'))
    );

    diagram.linkTemplate = goObj(go.Link, goObj(go.Shape, { strokeWidth: 1.5 }));

    const model = goObj(go.TreeModel);
    model.nodeDataArray = listItems(taggedData);
    diagram.model = model;

    return () => {
      diagram.div = null;
    };
  }, [taggedData]);

  return <div ref={diagramRef} style={{ width: '100%', height: '500px', backgroundColor: '#FFFFFF' }}></div>;
};

export default ParserTree;
