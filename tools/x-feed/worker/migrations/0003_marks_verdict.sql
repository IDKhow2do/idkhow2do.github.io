-- 我的评价：verdict 为 more（多推这类）/ less（Slop，少推）/ 空；note 为一句私人评语
ALTER TABLE marks ADD COLUMN verdict TEXT NOT NULL DEFAULT '' CHECK (verdict IN ('', 'more', 'less'));
ALTER TABLE marks ADD COLUMN note TEXT NOT NULL DEFAULT '';
