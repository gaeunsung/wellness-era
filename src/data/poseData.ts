import { Pose } from '../types/types';

// 실제 앱에서는 로컬 이미지를 import해서 사용합니다.
// 예: const dogImage = require('../assets/images/poses/downdog.png');

export const POSES: Pose[] = [
    {
        id: 'pose_001',
        names: {
            kr: '견상 자세',
            en: 'Downward Facing Dog',
            san: 'Adho Mukha Svanasana',
        },
        imageUrl: 'downdog_2d_flat.png', // Placeholder for 2D aesthetic
        targetMuscles: ['척추', '햄스트링', '종아리'],
        prerequisitePoses: ['소-고양이 자세', '강아지 자세'], // Warm-up flow
        mindfulGuide: '손바닥으로 바닥을 밀어내며 척추를 길게 늘려보세요. 머리의 무게를 바닥으로 툭 떨어뜨려 뇌의 압력을 낮춥니다.',
    },
    {
        id: 'pose_002',
        names: {
            kr: '전사 자세 II',
            en: 'Warrior II',
            san: 'Virabhadrasana II',
        },
        imageUrl: 'warrior2_2d_flat.png',
        targetMuscles: ['하체', '골반', '팔'],
        prerequisitePoses: ['타다아사나', '하이 런지'],
        mindfulGuide: '대지를 딛는 두 발의 뿌리를 깊게 내립니다. 시선은 손끝 너머의 고요한 지점을 응시하세요.',
    },
    {
        id: 'pose_003',
        names: {
            kr: '나무 자세',
            en: 'Tree Pose',
            san: 'Vrksasana',
        },
        imageUrl: 'treepose_2d_flat.png',
        targetMuscles: ['코어', '발목', '균형감각'],
        prerequisitePoses: ['타다아사나', '발목 스트레칭'],
        mindfulGuide: '흔들려도 괜찮습니다. 뿌리 깊은 나무처럼 내면의 중심축을 바로 세우는 것에 집중하세요.',
    },
    // Adding a few more for variety if needed, or keep minimal for MVP
    {
        id: 'pose_004',
        names: {
            kr: '아기 자세',
            en: 'Child\'s Pose',
            san: 'Balasana',
        },
        imageUrl: 'childspose_2d_flat.png',
        targetMuscles: ['등', '엉덩이', '마음의 휴식'],
        prerequisitePoses: [],
        mindfulGuide: '이마를 대지에 대고 모든 긴장을 내려놓습니다. 나 자신에게 돌아오는 가장 안전한 시간입니다.',
    },
    {
        id: 'pose_005',
        names: {
            kr: '송장 자세',
            en: 'Corpse Pose',
            san: 'Savasana',
        },
        imageUrl: 'savasana_2d_flat.png',
        targetMuscles: ['전신 이완', '신경계 안정'],
        prerequisitePoses: [],
        mindfulGuide: '몸의 모든 힘을 빼고 중력에 몸을 맡깁니다. 그저 존재하는 것만으로도 충분합니다.',
    }
];

export const getPoseById = (id: string): Pose | undefined => {
    return POSES.find((pose) => pose.id === id);
};
