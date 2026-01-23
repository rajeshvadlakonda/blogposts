-- @block Bookmarked query
-- @group blogpost
-- @name drafts


select 
	cv.title AS "title",
	cv.slug AS "slug",
	cv.content_id AS "cv_id",
	c.status AS "status",
	cv.body AS "content"
FROM
-- table name: cv
	"content_versions" cv,
	"contents" c
	

where
	-- cv.content_id = c.id
	-- AND 
	c.status = 'draft'