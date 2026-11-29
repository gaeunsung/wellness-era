import { Object3DNode } from '@react-three/fiber';
import { Group, Mesh, MeshStandardMaterial, SphereGeometry, CylinderGeometry, CapsuleGeometry, AmbientLight, PointLight } from 'three';

declare module '@react-three/fiber' {
    interface ThreeElements {
        group: Object3DNode<Group, typeof Group>;
        mesh: Object3DNode<Mesh, typeof Mesh>;
        meshStandardMaterial: Object3DNode<MeshStandardMaterial, typeof MeshStandardMaterial>;
        sphereGeometry: Object3DNode<SphereGeometry, typeof SphereGeometry>;
        cylinderGeometry: Object3DNode<CylinderGeometry, typeof CylinderGeometry>;
        capsuleGeometry: Object3DNode<CapsuleGeometry, typeof CapsuleGeometry>;
        ambientLight: Object3DNode<AmbientLight, typeof AmbientLight>;
        pointLight: Object3DNode<PointLight, typeof PointLight>;
    }
}
