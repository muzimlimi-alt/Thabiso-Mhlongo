const {
    validateSectionTree,
    assignIds,
    computeNumbering,
    renderSectionsToHtml,
    renderForPublicPage,
    parseHtmlToSections,
    diffSections,
    escHtml
} = require('../lib/legal-sections');

module.exports = async function ({ check }) {

    // --- escHtml ---
    check('escHtml encodes special characters', escHtml('a & b < c > d "e"') === 'a &amp; b &lt; c &gt; d &quot;e&quot;');
    check('escHtml handles null', escHtml(null) === '');

    // --- validateSectionTree ---
    check('validate rejects non-array', validateSectionTree('not an array') !== null);
    check('validate accepts empty array', validateSectionTree([]) === null);
    check('validate rejects section without id', validateSectionTree([{ heading: 'A', body_html: '' }]) !== null);
    check('validate rejects section with non-string heading', validateSectionTree([{ id: 'x', heading: 123, body_html: '' }]) !== null);
    check('validate accepts section with empty heading', validateSectionTree([{ id: 'x', heading: '', body_html: '' }]) === null);
    check('validate rejects heading over 200 chars', validateSectionTree([{ id: 'x', heading: 'a'.repeat(201), body_html: '' }]) !== null);
    check('validate rejects section without body_html', validateSectionTree([{ id: 'x', heading: 'A' }]) !== null);
    check('validate accepts valid section', validateSectionTree([{ id: 'x', heading: 'A', body_html: '<p>text</p>' }]) === null);

    var deep3 = [{
        id: 'a', heading: 'L1', body_html: '', children: [{
            id: 'b', heading: 'L2', body_html: '', children: [{
                id: 'c', heading: 'L3', body_html: '', children: [{
                    id: 'd', heading: 'L4', body_html: '', children: []
                }]
            }]
        }]
    }];
    check('validate rejects depth > 3', validateSectionTree(deep3, 3) !== null);
    check('validate accepts depth = 3', validateSectionTree([{
        id: 'a', heading: 'L1', body_html: '', children: [{
            id: 'b', heading: 'L2', body_html: '', children: [{
                id: 'c', heading: 'L3', body_html: '', children: []
            }]
        }]
    }], 3) === null);

    // --- assignIds ---
    var noIds = [{ heading: 'A', body_html: '' }, { heading: 'B', body_html: '', children: [{ heading: 'B1', body_html: '' }] }];
    var withIds = assignIds(noIds);
    check('assignIds gives every section an id', withIds[0].id && withIds[1].id && withIds[1].children[0].id);
    check('assignIds preserves existing ids', assignIds([{ id: 'keep', heading: 'X', body_html: '' }])[0].id === 'keep');

    // --- computeNumbering ---
    var tree = [
        { id: 'a', heading: 'First', children: [
            { id: 'b', heading: 'Sub', children: [
                { id: 'c', heading: 'SubSub', children: [] }
            ] }
        ] },
        { id: 'd', heading: 'Second', children: [] }
    ];
    var nums = computeNumbering(tree);
    check('numbering: top-level = 1, 2', nums[0].number === '1' && nums[3].number === '2');
    check('numbering: nested = 1.1', nums[1].number === '1.1');
    check('numbering: deeply nested = 1.1.1', nums[2].number === '1.1.1');
    check('numbering: returns all 4 entries', nums.length === 4);

    // --- renderSectionsToHtml ---
    var rendered = renderSectionsToHtml([
        { heading: 'Intro', body_html: '<p>hello</p>', children: [
            { heading: 'Detail', body_html: '<p>world</p>', children: [] }
        ] }
    ]);
    check('renderSectionsToHtml includes numbered heading', rendered.includes('1. Intro</h5>') && rendered.includes('id="s-intro"'));
    check('renderSectionsToHtml includes sub heading', rendered.includes('1.1. Detail</h5>') && rendered.includes('id="s-detail"'));
    check('renderSectionsToHtml includes body', rendered.includes('<p>hello</p>'));

    // --- renderForPublicPage ---
    check('renderForPublicPage null doc returns empty', renderForPublicPage(null) === '');
    check('renderForPublicPage falls back to content_html', renderForPublicPage({ content_html: '<p>fallback</p>' }) === '<p>fallback</p>');
    var structDoc = {
        sections_json: JSON.stringify({
            preamble_html: '<p>preamble</p>',
            sections: [{ heading: 'S1', body_html: '<p>body</p>', children: [] }]
        })
    };
    var publicHtml = renderForPublicPage(structDoc);
    check('renderForPublicPage renders preamble', publicHtml.includes('<p>preamble</p>'));
    check('renderForPublicPage renders numbered section', publicHtml.includes('1. S1'));

    // --- parseHtmlToSections ---
    var parsed = parseHtmlToSections('<p>intro</p><h5>1. First Section</h5><p>body1</p><h5>2. Second</h5><p>body2</p>');
    check('parseHtmlToSections extracts preamble', parsed.preamble_html === '<p>intro</p>');
    check('parseHtmlToSections extracts 2 sections', parsed.sections.length === 2);
    check('parseHtmlToSections strips numbering prefix', parsed.sections[0].heading === 'First Section');
    check('parseHtmlToSections captures body', parsed.sections[0].body_html === '<p>body1</p>');
    check('parseHtmlToSections each section has an id', parsed.sections.every(s => s.id && typeof s.id === 'string'));

    var emptyParsed = parseHtmlToSections('');
    check('parseHtmlToSections empty input', emptyParsed.preamble_html === '' && emptyParsed.sections.length === 0);

    // --- diffSections ---
    var oldTree = { sections: [{ id: 'a', heading: 'Old', body_html: '<p>old</p>', children: [] }], preamble_html: '<p>pre</p>' };
    var newTree = { sections: [{ id: 'a', heading: 'Renamed', body_html: '<p>new</p>', children: [] }, { id: 'b', heading: 'Added', body_html: '', children: [] }], preamble_html: '<p>pre2</p>' };
    var diff = diffSections(oldTree, newTree);
    check('diffSections detects renamed section', diff.some(d => d.type === 'renamed' && d.id === 'a'));
    check('diffSections detects body change', diff.some(d => d.type === 'body_changed' && d.id === 'a'));
    check('diffSections detects added section', diff.some(d => d.type === 'added' && d.id === 'b'));
    check('diffSections detects preamble change', diff.some(d => d.type === 'preamble_changed'));

    var removeDiff = diffSections({ sections: [{ id: 'x', heading: 'Gone', body_html: '', children: [] }] }, { sections: [] });
    check('diffSections detects removed section', removeDiff.some(d => d.type === 'removed' && d.id === 'x'));

    check('diffSections handles string input', diffSections(JSON.stringify(oldTree), JSON.stringify(newTree)).length > 0);
};
