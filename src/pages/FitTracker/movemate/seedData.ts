import type { Template, TemplateExercise } from './types';

// 由 MoveMate 連接器 get_workout_details 於 2026-12-14 讀出之現況產生，勿手改數值；
// 課表調整經聊天指示後同步更新此檔與 Supabase。
export const SEED_TEMPLATES: Template[] = [
  {
    "slug": "chest-biceps",
    "title": "Chest & Biceps",
    "titleZh": "胸＋二頭",
    "movemateWorkoutId": "hbmham96y2utmltdvxlp0vd0",
    "exercises": [
      {
        "exerciseSlug": "dumbbell-incline-bench-press",
        "nameEn": "Dumbbell Incline Bench Press",
        "nameZh": "30度上斜啞鈴臥推",
        "category": "Compound",
        "notesZh": "30度上斜啞鈴臥推｜單手20kg｜掌心內旋45度護胸｜目標：8-10下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 120,
        "supersetGroup": null,
        "sortOrder": 0,
        "sets": [
          {
            "targetReps": 8,
            "targetWeightKg": 40,
            "targetWeightLeftKg": 20,
            "targetWeightRightKg": 20,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 40,
            "targetWeightLeftKg": 20,
            "targetWeightRightKg": 20,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 40,
            "targetWeightLeftKg": 20,
            "targetWeightRightKg": 20,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 40,
            "targetWeightLeftKg": 20,
            "targetWeightRightKg": 20,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "machine-chest-press",
        "nameEn": "Machine Chest Press",
        "nameZh": "坐姿器械推胸",
        "category": "Compound",
        "notesZh": "坐姿器械推胸｜頂峰組 50kg｜握把對齊乳頭下緣；退階組 37.5kg｜目標：頂峰組8下、退階組10-12下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 90,
        "supersetGroup": null,
        "sortOrder": 1,
        "sets": [
          {
            "targetReps": 8,
            "targetWeightKg": 50,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 37.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 37.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 37.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "pec-deck-fly",
        "nameEn": "Pec Deck Fly",
        "nameZh": "坐姿蝴蝶機夾胸",
        "category": "Isolation",
        "notesZh": "坐姿蝴蝶機夾胸｜45-55kg｜手臂不超過軀幹平面｜目標：12-15下｜節奏：3-0-1-1｜分類：Isolation",
        "tempo": "3-0-1-1",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 2,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "high-to-low-cable-fly",
        "nameEn": "High-to-Low Cable Fly",
        "nameZh": "高位滑輪夾胸",
        "category": "Isolation",
        "notesZh": "高位滑輪夾胸｜單邊12.5-17.5kg｜僅最後一組降重30%再10下｜目標：12-15下｜節奏：3-0-1-0｜分類：Isolation｜特殊組別：Drop 2",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 3,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "dumbbell-one-arm-seated-preacher-curl",
        "nameEn": "Dumbbell One Arm Seated Preacher Curl",
        "nameZh": "單臂牧師椅啞鈴彎舉",
        "category": "Isolation",
        "notesZh": "單臂牧師椅啞鈴彎舉｜單手10kg｜左手先做 右手同次數｜目標：10-12下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 4,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": 10,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 10,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 10,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 10,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-rope-hammer-curl",
        "nameEn": "Cable Rope Hammer Curl",
        "nameZh": "滑輪繩索錘式彎舉",
        "category": "Isolation",
        "notesZh": "滑輪繩索錘式彎舉｜20-27.5kg｜大臂夾緊｜目標：12下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 5,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "hanging-knee-raises",
        "nameEn": "Hanging Knee Raises",
        "nameZh": "懸垂屈膝捲腹",
        "category": "Isolation",
        "notesZh": "懸垂屈膝捲腹｜可夾2-4kg｜捲起骨盆｜目標：12-15下｜節奏：2-0-1-0｜分類：Isolation",
        "tempo": "2-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 6,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-pallof-press",
        "nameEn": "Cable Pallof Press",
        "nameZh": "滑輪抗旋轉推舉",
        "category": "Isolation",
        "notesZh": "滑輪抗旋轉推舉｜17.5-22.5kg｜每邊12下｜目標：12下｜節奏：2-0-1-1｜分類：Isolation",
        "tempo": "2-0-1-1",
        "restSeconds": 45,
        "supersetGroup": null,
        "sortOrder": 7,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      }
    ]
  },
  {
    "slug": "back-triceps",
    "title": "Back & Triceps",
    "titleZh": "背＋三頭",
    "movemateWorkoutId": "budqzxpqyzqv8z4x3ithuibl",
    "exercises": [
      {
        "exerciseSlug": "lat-pulldown",
        "nameEn": "Lat Pulldown",
        "nameZh": "寬握滑輪下拉",
        "category": "Compound",
        "notesZh": "寬握滑輪下拉｜60kg｜可換負重引體+5kg｜目標：8-10下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 120,
        "supersetGroup": null,
        "sortOrder": 0,
        "sets": [
          {
            "targetReps": 8,
            "targetWeightKg": 60,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 60,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 60,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 60,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "chest-supported-t-bar-row",
        "nameEn": "Chest-Supported T-Bar Row",
        "nameZh": "胸靠墊T槓划船",
        "category": "Compound",
        "notesZh": "胸靠墊T槓划船｜頂峰組 37.5kg｜夾肩胛1秒；退階組 27.5kg｜目標：頂峰組8下、退階組10下｜節奏：3-0-1-1｜分類：Compound",
        "tempo": "3-0-1-1",
        "restSeconds": 90,
        "supersetGroup": null,
        "sortOrder": 1,
        "sets": [
          {
            "targetReps": 8,
            "targetWeightKg": 37.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 27.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 27.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 27.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-seated-row",
        "nameEn": "Cable Seated Row",
        "nameZh": "坐姿窄距滑輪划船",
        "category": "Compound",
        "notesZh": "坐姿窄距滑輪划船｜55-65kg｜拉向肚臍｜目標：10-12下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 90,
        "supersetGroup": null,
        "sortOrder": 2,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "dumbbell-one-arm-row",
        "nameEn": "Dumbbell One Arm Row",
        "nameZh": "單臂啞鈴划船",
        "category": "Compound",
        "notesZh": "單臂啞鈴划船｜單手22-26kg｜每邊 左手先做｜目標：10-12下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 3,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "incline-ez-bar-skull-crusher",
        "nameEn": "Incline EZ-Bar Skull Crusher",
        "nameZh": "上斜板EZ槓臂屈伸",
        "category": "Isolation",
        "notesZh": "上斜板EZ槓臂屈伸｜22.5-30kg｜30度上斜椅｜目標：10-12下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 75,
        "supersetGroup": null,
        "sortOrder": 4,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-rope-triceps-pushdown",
        "nameEn": "Cable Rope Triceps Pushdown",
        "nameZh": "滑輪繩索下壓",
        "category": "Isolation",
        "notesZh": "滑輪繩索下壓｜20kg｜僅最後一組降重30%｜目標：12-15下｜節奏：3-0-1-0｜分類：Isolation｜特殊組別：Drop 2",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 5,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": 20,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 20,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 20,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-standing-crunch",
        "nameEn": "Cable Standing Crunch",
        "nameZh": "跪姿滑輪捲腹",
        "category": "Isolation",
        "notesZh": "跪姿滑輪捲腹｜35-45kg｜圓背捲腹｜目標：15下｜節奏：2-0-1-1｜分類：Isolation",
        "tempo": "2-0-1-1",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 6,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "hyperextension",
        "nameEn": "Hyperextension",
        "nameZh": "羅馬椅背伸展",
        "category": "Isolation",
        "notesZh": "羅馬椅背伸展｜自體重或5-10kg｜目標：15下｜節奏：2-0-1-1｜分類：Isolation",
        "tempo": "2-0-1-1",
        "restSeconds": 45,
        "supersetGroup": null,
        "sortOrder": 7,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      }
    ]
  },
  {
    "slug": "legs-knee-safe",
    "title": "Legs (Knee-Safe)",
    "titleZh": "腿（護膝）",
    "movemateWorkoutId": "dsnuei95g5zc2zka3onugbkf",
    "exercises": [
      {
        "exerciseSlug": "box-squat",
        "nameEn": "Box Squat",
        "nameZh": "寬站距箱式深蹲",
        "category": "Compound",
        "notesZh": "寬站距箱式深蹲｜頂峰組 65kg｜寬站距 小腿垂直 護膝；退階組 52.5kg｜目標：頂峰組8下、退階組10下｜節奏：3-1-1-0｜分類：Compound",
        "tempo": "3-1-1-0",
        "restSeconds": 120,
        "supersetGroup": null,
        "sortOrder": 0,
        "sets": [
          {
            "targetReps": 8,
            "targetWeightKg": 65,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 52.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 52.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 52.5,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "barbell-romanian-deadlift",
        "nameEn": "Barbell Romanian Deadlift",
        "nameZh": "羅馬尼亞硬舉",
        "category": "Compound",
        "notesZh": "羅馬尼亞硬舉｜65kg｜髖後推 膝角度固定｜目標：8-10下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 120,
        "supersetGroup": null,
        "sortOrder": 1,
        "sets": [
          {
            "targetReps": 8,
            "targetWeightKg": 65,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 65,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 65,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 65,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "leg-press",
        "nameEn": "Leg Press",
        "nameZh": "高位寬距腿推舉",
        "category": "Compound",
        "notesZh": "高位寬距腿推舉｜120kg｜高位寬距 膝90度即推 不鎖死｜目標：12下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 90,
        "supersetGroup": null,
        "sortOrder": 2,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": 120,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 120,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 120,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 120,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "seated-leg-curl",
        "nameEn": "Seated Leg Curl",
        "nameZh": "坐姿腿彎舉",
        "category": "Isolation",
        "notesZh": "坐姿腿彎舉｜40-50kg｜目標：12-15下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 3,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "seated-leg-extension",
        "nameEn": "Seated Leg Extension",
        "nameZh": "短行程坐姿腿屈伸",
        "category": "Isolation",
        "notesZh": "短行程坐姿腿屈伸｜30-40kg｜只做上半程45-0度 護膝｜目標：15下｜節奏：2-0-1-0｜分類：Isolation",
        "tempo": "2-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 4,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "lying-reverse-crunch",
        "nameEn": "Lying Reverse Crunch",
        "nameZh": "仰臥反向捲腹",
        "category": "Isolation",
        "notesZh": "仰臥反向捲腹｜下背貼地｜目標：15下｜節奏：2-0-1-0｜分類：Isolation",
        "tempo": "2-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 5,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "dead-bug",
        "nameEn": "Dead Bug",
        "nameZh": "死蟲式＋抗力球擠壓",
        "category": "Isolation",
        "notesZh": "死蟲式＋抗力球擠壓｜每邊10下｜抗力球擠壓｜目標：10下｜節奏：2-0-1-0｜分類：Isolation",
        "tempo": "2-0-1-0",
        "restSeconds": 45,
        "supersetGroup": null,
        "sortOrder": 6,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      }
    ]
  },
  {
    "slug": "shoulders-arms",
    "title": "Shoulders & Arms",
    "titleZh": "肩膀手臂",
    "movemateWorkoutId": "jjfj0v0086ln5mxvt2mnqcvt",
    "exercises": [
      {
        "exerciseSlug": "dumbbell-seated-shoulder-press",
        "nameEn": "Dumbbell Seated Shoulder Press",
        "nameZh": "坐姿啞鈴推舉",
        "category": "Compound",
        "notesZh": "坐姿啞鈴推舉｜單手14kg｜手肘內收30度｜目標：8-10下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 90,
        "supersetGroup": null,
        "sortOrder": 0,
        "sets": [
          {
            "targetReps": 8,
            "targetWeightKg": 28,
            "targetWeightLeftKg": 14,
            "targetWeightRightKg": 14,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 28,
            "targetWeightLeftKg": 14,
            "targetWeightRightKg": 14,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 28,
            "targetWeightLeftKg": 14,
            "targetWeightRightKg": 14,
            "targetDurationSec": null
          },
          {
            "targetReps": 8,
            "targetWeightKg": 28,
            "targetWeightLeftKg": 14,
            "targetWeightRightKg": 14,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "dumbbell-lateral-raises",
        "nameEn": "Dumbbell Lateral Raises",
        "nameZh": "啞鈴側平舉",
        "category": "Isolation",
        "notesZh": "啞鈴側平舉｜單手10-12kg｜最後兩組力竭換7kg再15下｜目標：12-15下｜節奏：3-0-1-0｜分類：Isolation｜特殊組別：Drop 2",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 1,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "chest-supported-rear-delt-fly",
        "nameEn": "Chest-Supported Rear Delt Fly",
        "nameZh": "俯臥上斜椅啞鈴飛鳥",
        "category": "Isolation",
        "notesZh": "俯臥上斜椅啞鈴飛鳥｜單手8-12kg｜胸貼30度椅｜目標：15下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 2,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-rope-face-pull",
        "nameEn": "Cable Rope Face Pull",
        "nameZh": "滑輪面拉",
        "category": "Isolation",
        "notesZh": "滑輪面拉｜20-27.5kg｜外旋停2秒｜目標：15-20下｜節奏：3-0-1-2｜分類：Isolation",
        "tempo": "3-0-1-2",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 3,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "incline-db-curl",
        "nameEn": "Incline DB Curl",
        "nameZh": "上斜啞鈴彎舉",
        "category": "Isolation",
        "notesZh": "上斜啞鈴彎舉｜單手12kg｜左臂優先｜目標：10下｜節奏：3-0-1-0｜分類：Isolation｜超級組：A",
        "tempo": "3-0-1-0",
        "restSeconds": 75,
        "supersetGroup": "A",
        "sortOrder": 4,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": 24,
            "targetWeightLeftKg": 12,
            "targetWeightRightKg": 12,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 24,
            "targetWeightLeftKg": 12,
            "targetWeightRightKg": 12,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 24,
            "targetWeightLeftKg": 12,
            "targetWeightRightKg": 12,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": 24,
            "targetWeightLeftKg": 12,
            "targetWeightRightKg": 12,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-overhead-extension-rope",
        "nameEn": "Cable Overhead Extension (Rope)",
        "nameZh": "滑輪過頭臂屈伸",
        "category": "Isolation",
        "notesZh": "滑輪過頭臂屈伸｜20kg｜無縫銜接｜目標：12下｜節奏：3-0-1-0｜分類：Isolation｜超級組：A",
        "tempo": "3-0-1-0",
        "restSeconds": 75,
        "supersetGroup": "A",
        "sortOrder": 5,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": 20,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 20,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 20,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": 20,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "ab-wheel-rollout",
        "nameEn": "Ab Wheel Rollout",
        "nameZh": "跪姿健腹輪",
        "category": "Isolation",
        "notesZh": "跪姿健腹輪｜右膝墊厚墊｜骨盆後傾｜目標：10-12下｜節奏：2-0-1-0｜分類：Isolation",
        "tempo": "2-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 6,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "dumbbell-russian-twist",
        "nameEn": "Dumbbell Russian Twist",
        "nameZh": "俄羅斯轉體",
        "category": "Isolation",
        "notesZh": "俄羅斯轉體｜藥球6-8kg｜左右各10｜目標：20下｜節奏：2-0-1-0｜分類：Isolation",
        "tempo": "2-0-1-0",
        "restSeconds": 45,
        "supersetGroup": null,
        "sortOrder": 7,
        "sets": [
          {
            "targetReps": 20,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 20,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 20,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      }
    ]
  },
  {
    "slug": "weak-points",
    "title": "Weak Points",
    "titleZh": "Weak Points",
    "movemateWorkoutId": "hha95urlruyufc7jwl7q0hnb",
    "exercises": [
      {
        "exerciseSlug": "low-to-high-cable-fly",
        "nameEn": "Low to High Cable Fly",
        "nameZh": "低位滑輪上斜夾胸",
        "category": "Isolation",
        "notesZh": "低位滑輪上斜夾胸｜單邊10-15kg｜目標：12-15下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 0,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "straight-arm-pulldown",
        "nameEn": "Straight-Arm Pulldown",
        "nameZh": "器械直臂下壓",
        "category": "Isolation",
        "notesZh": "器械直臂下壓｜22.5-30kg｜前傾30度｜目標：12-15下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 1,
        "sets": [
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 12,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "cable-lateral-raise",
        "nameEn": "Cable Lateral Raise",
        "nameZh": "單臂滑輪側平舉",
        "category": "Isolation",
        "notesZh": "單臂滑輪側平舉｜單邊5-10kg｜每邊 左手先做｜目標：15下｜節奏：3-0-1-0｜分類：Isolation",
        "tempo": "3-0-1-0",
        "restSeconds": 45,
        "supersetGroup": null,
        "sortOrder": 2,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "single-leg-romanian-deadlift-dumbbell",
        "nameEn": "Single Leg Romanian Deadlift (Dumbbell)",
        "nameZh": "單腿羅馬尼亞硬舉",
        "category": "Compound",
        "notesZh": "單腿羅馬尼亞硬舉｜單手14-18kg｜每邊｜取代分腿蹲護膝｜目標：10下｜節奏：3-0-1-0｜分類：Compound",
        "tempo": "3-0-1-0",
        "restSeconds": 75,
        "supersetGroup": null,
        "sortOrder": 3,
        "sets": [
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 10,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "machine-seated-calf-raise",
        "nameEn": "Machine Seated Calf Raise",
        "nameZh": "坐姿提踵",
        "category": "Isolation",
        "notesZh": "坐姿提踵｜35-45kg｜底部停2秒｜目標：15下｜節奏：2-2-1-0｜分類：Isolation",
        "tempo": "2-2-1-0",
        "restSeconds": 45,
        "supersetGroup": null,
        "sortOrder": 4,
        "sets": [
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 15,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "bicycle-crunches",
        "nameEn": "Bicycle Crunches",
        "nameZh": "仰臥單車捲腹",
        "category": "Isolation",
        "notesZh": "仰臥單車捲腹｜慢速｜胸椎旋轉｜目標：24下｜節奏：2-0-2-0｜分類：Isolation",
        "tempo": "2-0-2-0",
        "restSeconds": 60,
        "supersetGroup": null,
        "sortOrder": 5,
        "sets": [
          {
            "targetReps": 24,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 24,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 24,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          },
          {
            "targetReps": 24,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": null
          }
        ]
      },
      {
        "exerciseSlug": "rkc-plank",
        "nameEn": "RKC Plank",
        "nameZh": "RKC強力棒式支撐",
        "category": "Isolation",
        "notesZh": "RKC強力棒式支撐｜全身繃緊40秒｜目標：40秒｜分類：Isolation",
        "tempo": "",
        "restSeconds": 45,
        "supersetGroup": null,
        "sortOrder": 6,
        "sets": [
          {
            "targetReps": null,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": 40
          },
          {
            "targetReps": null,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": 40
          },
          {
            "targetReps": null,
            "targetWeightKg": null,
            "targetWeightLeftKg": null,
            "targetWeightRightKg": null,
            "targetDurationSec": 40
          }
        ]
      }
    ]
  }
];


/** 課表外備選動作（換動作清單用，不屬於任何模板） */
export const EXTRA_EXERCISES: TemplateExercise[] = [
  {
    exerciseSlug: 'machine-crunch',
    nameEn: 'Machine Crunch',
    nameZh: '器械捲腹',
    category: 'Core',
    notesZh: '器械捲腹｜2026-12-13 續練替代健腹輪使用，60kg',
    tempo: '',
    restSeconds: 60,
    supersetGroup: null,
    sortOrder: 999,
    sets: Array.from({ length: 4 }, () => ({
      targetReps: 12,
      targetWeightKg: 60,
      targetWeightLeftKg: null,
      targetWeightRightKg: null,
      targetDurationSec: null,
    })),
  },
];
