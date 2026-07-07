import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT' || req.method === 'PATCH') {
    const { title, body, category, priority, publishDate, image } = req.body;

    if (!title || !body || !category || !priority || !publishDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const date = new Date(publishDate);
    if (isNaN(date.getTime())) {
      return res.status(400).json({ error: 'Invalid date format' });
    }

    try {
      const notice = await prisma.notice.update({
        where: { id },
        data: {
          title,
          body,
          category,
          priority,
          publishDate: date,
          image: image || null,
        }
      });
      return res.status(200).json(notice);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Failed to update notice' });
    }
  } else if (req.method === 'DELETE') {
    try {
      await prisma.notice.delete({
        where: { id },
      });
      return res.status(204).end();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Failed to delete notice' });
    }
  } else {
    res.setHeader('Allow', ['PUT', 'PATCH', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
