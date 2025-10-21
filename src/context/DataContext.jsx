import React, { createContext, useState, useContext, useEffect } from 'react';

// --- Dữ liệu gia phả ban đầu ---
const initialFamilyTreeData = {
  id: 1, name: '... LONG', birthDate: '01/01/1950', avatar: 'https://placehold.co/80x80/d62828/ffffff?text=T0',
  spouse: { id: 1.5, name: 'Bà ...', birthDate: '01/01/1952', avatar: 'https://placehold.co/80x80/d62828/ffffff?text=V0' },
  children: [
    { id: 2, name: 'Tên 0/1', birthDate: '15/05/1975', avatar: 'https://placehold.co/80x80/f77f00/ffffff?text=T1', children: [] },
    {
      id: 3, name: 'Tên 0/2', birthDate: '20/11/1978', avatar: 'https://placehold.co/80x80/fcbf49/ffffff?text=T2',
      spouse: { id: 3.5, name: 'Vợ 0/2', birthDate: '01/01/1980', avatar: 'https://placehold.co/80x80/fcbf49/ffffff?text=V2' },
      children: [
        { id: 4, name: 'Tên 0/2/1', birthDate: '10/10/2000', avatar: 'https://placehold.co/80x80/eae2b7/333?text=T2-1', children: [] },
        { id: 5, name: 'Tên 0/2/2', birthDate: '05/03/2002', avatar: 'https://placehold.co/80x80/eae2b7/333?text=T2-2', children: [] },
        { id: 6, name: 'Tên 0/2/3', birthDate: '12/08/2005', avatar: 'https://placehold.co/80x80/eae2b7/333?text=T2-3', children: [] },
      ]
    },
    { id: 7, name: 'Tên 0/3', birthDate: '01/01/1982', avatar: 'https://placehold.co/80x80/003049/ffffff?text=T3', children: [] }
  ]
};

// Hàm đệ quy để tìm một nút trong cây và thêm con vào
const addMemberToNode = (node, parentId, newMember) => {
    if (node.id === parentId) {
        if (!node.children) node.children = [];
        node.children.push(newMember);
        return node;
    }
    if (node.children) {
        node.children = node.children.map(child => addMemberToNode(child, parentId, newMember));
    }
    return node;
};

// Hàm đệ quy để tìm một nút và thêm vợ/chồng
const addSpouseToNode = (node, partnerId, newSpouse) => {
    if (node.id === partnerId) {
        node.spouse = newSpouse;
        return node;
    }
    if (node.children) {
        node.children = node.children.map(child => addSpouseToNode(child, partnerId, newSpouse));
    }
    return node;
};

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
    const [familyTree, setFamilyTree] = useState(initialFamilyTreeData);
    const [allMembers, setAllMembers] = useState([]);

    const addMember = (newMember, parentId) => {
        const newTree = JSON.parse(JSON.stringify(familyTree));
        const updatedTree = addMemberToNode(newTree, parentId, newMember);
        setFamilyTree(updatedTree);
    };
    
    // Hàm mới để thêm vợ/chồng
    const addSpouse = (newSpouse, partnerId) => {
        const newTree = JSON.parse(JSON.stringify(familyTree));
        const updatedTree = addSpouseToNode(newTree, partnerId, newSpouse);
        setFamilyTree(updatedTree);
    };

    useEffect(() => {
        const flattenTree = (node) => {
            let members = [{ id: node.id, name: node.name, spouse: node.spouse }];
            if (node.spouse) {
                members.push({ id: node.spouse.id, name: node.spouse.name, spouse: true });
            }
            if (node.children) {
                node.children.forEach(child => {
                    members = members.concat(flattenTree(child));
                });
            }
            return members;
        };
        setAllMembers(flattenTree(familyTree));
    }, [familyTree]);

    const value = { familyTree, addMember, addSpouse, allMembers };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
    return useContext(DataContext);
};

